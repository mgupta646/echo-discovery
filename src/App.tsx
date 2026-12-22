import { useState } from "react";
import { anchors, group, lexical, sample, unique } from "./engine";
import { Bar, Range, Export } from "./ui";
export default function App() {
  const [text, set] = useState(sample),
    [min, change] = useState(18),
    [vectors, save] = useState<number[][]>(),
    [status, report] = useState(""),
    [effort, adjust] = useState<Record<string, number>>({});
  const notes = unique(text),
    lines = [...anchors, ...notes],
    busy = status === "Downloading MiniLM…";
  async function embed() {
    report("Downloading MiniLM…");
    try {
      const { pipeline, env } = await import("@huggingface/transformers");
      env.allowLocalModels = false;
      const model = await pipeline(
        "feature-extraction",
        "Xenova/all-MiniLM-L6-v2",
        { dtype: "q8", device: "wasm" },
      );
      const result = await model(lines, { pooling: "mean", normalize: true });
      save(result.tolist() as number[][]);
      report("MiniLM active");
      await model.dispose();
    } catch {
      save(undefined);
      report("Model unavailable. Using word overlap.");
    }
  }
  const bins = group(notes, vectors ?? lexical(lines), min / 100)
    .map((b) => ({ ...b, effort: effort[b.name] ?? b.effort }))
    .map((b) => ({
      ...b,
      rank: b.name === "Needs review" ? 0 : b.notes.length / b.effort,
    }))
    .sort((a, b) => b.rank - a.rank);
  return (
    <div className="grid">
      <section>
        <h2>Interview notes</h2>
        <p>
          One comment per line. Start with fictional interviews or paste up to
          80 anonymized notes.
        </p>
        <label>
          Import notes (.txt)
          <input
            type="file"
            disabled={busy}
            accept=".txt"
            style={{ maxWidth: "100%" }}
            onChange={async (e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              if (f.size > 32000) return report("File too large.");
              const t = await f.text();
              if (t.length > 8000 || unique(t).length > 80)
                return report("Limit to 80 notes and 8000 characters.");
              set(t);
              save(undefined);
              report("");
            }}
          />
        </label>
        <textarea
          rows={10}
          aria-label="Comments"
          disabled={busy}
          value={text}
          maxLength={8000}
          onChange={(e) => {
            set(e.target.value.split("\n").slice(0, 80).join("\n"));
            save(undefined);
            report("");
          }}
        />
        <Range
          label="Similarity cutoff"
          min={0}
          max={80}
          unit="%"
          value={min}
          set={change}
        />
        <button disabled={busy || !notes.length} onClick={embed}>
          Run MiniLM
        </button>
        <p>
          {status ||
            "Word overlap active. Optional model weights download from Hugging Face. Text stays in this browser."}
        </p>
      </section>
      <section>
        <small>{notes.length} unique comments</small>
        <h2>Roadmap candidates</h2>
        <p>
          Ranked by mentions per estimated day. Inspect evidence and change
          effort.
        </p>
        <div className="board">
          {bins.map((b) => (
            <details open key={b.name}>
              <summary>
                {b.name} · {b.notes.length}{" "}
                {b.notes.length === 1 ? "mention" : "mentions"}{" "}
                {b.rank > 0 ? " / " + b.rank.toFixed(2) + " per day" : ""}
              </summary>
              {b.name !== "Needs review" && (
                <Range
                  label="Days"
                  min={1}
                  max={15}
                  value={b.effort}
                  set={(x) => adjust({ ...effort, [b.name]: x })}
                />
              )}
              {b.notes.map((n) => (
                <blockquote key={n.text}>
                  {n.text} · {n.score.toFixed(2)}
                </blockquote>
              ))}
            </details>
          ))}
        </div>
        <Bar
          label="Coverage"
          value={
            Number(notes.length > 0) -
            bins.find((b) => b.name === "Needs review")!.notes.length /
              (notes.length || 1)
          }
        />
        <Export
          name="backlog"
          data={{ method: vectors ? "MiniLM" : "lexical", min, bins }}
        />
      </section>
    </div>
  );
}
