// file: frontend/src/pages/Flashcards.jsx
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

function Flashcard({ front, back, flipped, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="group relative h-full w-full rounded-3xl border border-zinc-200 bg-white shadow-sm transition hover:shadow-md focus:outline-none focus:ring-2 focus:ring-zinc-300"
      style={{ perspective: "1200px" }}
      aria-label="Flip flashcard"
    >
      <div
        className="relative h-full w-full transition-transform duration-500 [transform-style:preserve-3d]"
        style={{ transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)" }}
      >
        {/* Front */}
        <div className="absolute inset-0 grid place-items-center p-6 [backface-visibility:hidden]">
          <div className="w-full">
            <div className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
              Question
            </div>
            <div className="mt-3 text-balance text-2xl font-semibold text-zinc-900">
              {front}
            </div>
            <div className="mt-4 text-sm text-zinc-500">Click to flip</div>
          </div>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 grid place-items-center p-6 [backface-visibility:hidden]"
          style={{ transform: "rotateY(180deg)" }}
        >
          <div className="w-full">
            <div className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
              Answer
            </div>
            <div className="mt-3 text-balance text-2xl font-semibold text-zinc-900">
              {back}
            </div>
            <div className="mt-4 text-sm text-zinc-500">Click to flip back</div>
          </div>
        </div>
      </div>
    </button>
  );
}

export default function Flashcards() {
  const cards = useMemo(
    () => [
      { id: "c1", front: "Card 1 question", back: "Card 1 answer" },
      { id: "c2", front: "Card 2 question", back: "Card 2 answer" },
      { id: "c3", front: "Card 3 question", back: "Card 3 answer" },
      { id: "c4", front: "Card 4 question", back: "Card 4 answer" },
    ],
    []
  );

  const [flipped, setFlipped] = useState(() =>
    Object.fromEntries(cards.map((c) => [c.id, false]))
  );

  return (
    <div className="min-h-dvh w-screen bg-zinc-50 text-zinc-900">
      <div className="mx-auto flex min-h-dvh max-w-6xl flex-col px-4 py-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <h1 className="text-4xl font-semibold leading-tight">Flashcards</h1>
            <p className="mt-1 text-sm text-zinc-500">
              4 cards, full-screen grid. Click any card to flip.
            </p>
          </div>

          <Link
            to="/"
            className="rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-50"
          >
            ← Back
          </Link>
        </div>

        {/* Full-page 2x2 grid */}
        <div className="mt-6 grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2">
          {cards.map((c) => (
            <Flashcard
              key={c.id}
              front={c.front}
              back={c.back}
              flipped={!!flipped[c.id]}
              onToggle={() =>
                setFlipped((prev) => ({ ...prev, [c.id]: !prev[c.id] }))
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
}