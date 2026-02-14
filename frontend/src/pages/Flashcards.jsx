// // file: frontend/src/pages/Flashcards.jsx
// import { useMemo, useState } from "react";
// import { Link } from "react-router-dom";

// function Flashcard({ front, back, flipped, onToggle }) {
//   return (
//     <button
//       type="button"
//       onClick={onToggle}
//       className="group relative h-full w-full rounded-3xl border border-zinc-200 bg-white shadow-sm transition hover:shadow-md focus:outline-none focus:ring-2 focus:ring-zinc-300"
//       style={{ perspective: "1200px" }}
//       aria-label="Flip flashcard"
//     >
//       <div
//         className="relative h-full w-full transition-transform duration-500 [transform-style:preserve-3d]"
//         style={{ transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)" }}
//       >
//         {/* Front */}
//         <div className="absolute inset-0 grid place-items-center p-6 [backface-visibility:hidden]">
//           <div className="w-full">
//             <div className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
//               Question
//             </div>
//             <div className="mt-3 text-balance text-2xl font-semibold text-zinc-900">
//               {front}
//             </div>
//             <div className="mt-4 text-sm text-zinc-500">Click to flip</div>
//           </div>
//         </div>

//         {/* Back */}
//         <div
//           className="absolute inset-0 grid place-items-center p-6 [backface-visibility:hidden]"
//           style={{ transform: "rotateY(180deg)" }}
//         >
//           <div className="w-full">
//             <div className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
//               Answer
//             </div>
//             <div className="mt-3 text-balance text-2xl font-semibold text-zinc-900">
//               {back}
//             </div>
//             <div className="mt-4 text-sm text-zinc-500">Click to flip back</div>
//           </div>
//         </div>
//       </div>
//     </button>
//   );
// }

// export default function Flashcards() {
//   const cards = useMemo(
//     () => [
//       { id: "c1", front: "Card 1 question", back: "Card 1 answer" },
//       { id: "c2", front: "Card 2 question", back: "Card 2 answer" },
//       { id: "c3", front: "Card 3 question", back: "Card 3 answer" },
//       { id: "c4", front: "Card 4 question", back: "Card 4 answer" },
//     ],
//     []
//   );

//   const [flipped, setFlipped] = useState(() =>
//     Object.fromEntries(cards.map((c) => [c.id, false]))
//   );

//   return (
//     <div className="min-h-dvh w-screen bg-zinc-50 text-zinc-900">
//       <div className="mx-auto flex min-h-dvh max-w-6xl flex-col px-4 py-6">
//         {/* Header */}
//         <div className="flex items-start justify-between gap-3">
//           <div>
//             <h1 className="text-4xl font-semibold leading-tight">Flashcards</h1>
//             <p className="mt-1 text-sm text-zinc-500">
//               4 cards, full-screen grid. Click any card to flip.
//             </p>
//           </div>

//           <Link
//             to="/"
//             className="rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-50"
//           >
//             ← Back
//           </Link>
//         </div>

//         {/* Full-page 2x2 grid */}
//         <div className="mt-6 grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2">
//           {cards.map((c) => (
//             <Flashcard
//               key={c.id}
//               front={c.front}
//               back={c.back}
//               flipped={!!flipped[c.id]}
//               onToggle={() =>
//                 setFlipped((prev) => ({ ...prev, [c.id]: !prev[c.id] }))
//               }
//             />
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

// file: frontend/src/pages/Flashcards.jsx
import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

function Flashcard({ front, back, flipped, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="group relative h-full w-full min-h-[300px] rounded-3xl border-2 border-zinc-300 bg-white shadow-lg transition hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
      style={{ perspective: "1200px" }}
      aria-label="Flip flashcard"
    >
      <div
        className="relative h-full w-full transition-transform duration-500 [transform-style:preserve-3d]"
        style={{ transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)" }}
      >
        {/* Front - Question Side */}
        <div className="absolute inset-0 flex flex-col items-center justify-center p-8 [backface-visibility:hidden] bg-gradient-to-br from-white to-zinc-50 rounded-3xl">
          <div className="w-full h-full flex flex-col items-center justify-center">
            <div className="mb-3 rounded-full bg-zinc-900 px-4 py-1 text-xs font-bold uppercase tracking-wide text-white">
              Question
            </div>
            <div className="mt-2 flex-1 flex items-center justify-center w-full overflow-y-auto">
              <p className="text-center text-xl font-semibold text-zinc-900 leading-relaxed px-4">
                {front}
              </p>
            </div>
            <div className="mt-4 text-xs text-zinc-400 font-medium">
              Click to reveal answer →
            </div>
          </div>
        </div>

        {/* Back - Answer Side */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center p-8 [backface-visibility:hidden] bg-gradient-to-br from-blue-50 to-blue-100 rounded-3xl"
          style={{ transform: "rotateY(180deg)" }}
        >
          <div className="w-full h-full flex flex-col items-center justify-center">
            <div className="mb-3 rounded-full bg-blue-600 px-4 py-1 text-xs font-bold uppercase tracking-wide text-white">
              Answer
            </div>
            <div className="mt-2 flex-1 flex items-center justify-center w-full overflow-y-auto">
              <p className="text-center text-lg text-zinc-900 leading-relaxed px-4">
                {back}
              </p>
            </div>
            <div className="mt-4 text-xs text-blue-600 font-medium">
              ← Click to see question
            </div>
          </div>
        </div>
      </div>
    </button>
  );
}

export default function Flashcards() {
  const location = useLocation();
  const navigate = useNavigate();
  
  const [cards, setCards] = useState([]);
  const [summary, setSummary] = useState("");
  const [flipped, setFlipped] = useState({});

  useEffect(() => {
    // Get flashcards from navigation state
    if (location.state?.flashcards) {
      const flashcards = location.state.flashcards.map((card, index) => ({
        id: `card-${index}`,
        front: card.question,
        back: card.answer,
      }));
      setCards(flashcards);
      setSummary(location.state.summary || "");
      
      // Initialize flipped state
      const initialFlipped = {};
      flashcards.forEach(card => {
        initialFlipped[card.id] = false;
      });
      setFlipped(initialFlipped);
    } else {
      // If no flashcards in state, redirect back to home
      navigate('/');
    }
  }, [location.state, navigate]);

  if (cards.length === 0) {
    return (
      <div className="min-h-dvh w-screen bg-zinc-50 text-zinc-900 flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">🎴</div>
          <h2 className="text-xl font-semibold mb-2">No Flashcards Available</h2>
          <p className="text-sm text-zinc-500 mb-4">Generate flashcards from a conversation first</p>
          <Link
            to="/"
            className="rounded-xl bg-zinc-900 px-4 py-2 text-sm font-semibold text-white hover:bg-zinc-800"
          >
            Go Back
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-dvh w-screen bg-zinc-50 text-zinc-900">
      <div className="mx-auto flex min-h-dvh max-w-7xl flex-col px-4 py-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-6">
          <div className="flex-1">
            <h1 className="text-4xl font-bold leading-tight text-zinc-900">Study Flashcards</h1>
            <p className="mt-2 text-sm text-zinc-600">
              {cards.length} card{cards.length !== 1 ? 's' : ''} generated from your conversation • Click to flip
            </p>
            {summary && (
              <div className="mt-3 text-sm text-zinc-700 bg-blue-50 border-2 border-blue-200 rounded-2xl p-4">
                <span className="font-bold text-blue-900">Summary:</span> {summary}
              </div>
            )}
          </div>

          <Link
            to="/"
            className="rounded-xl border-2 border-zinc-300 bg-white px-4 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-50 transition"
          >
            ← Back to Chat
          </Link>
        </div>

        {/* Flashcards Grid - Fixed height */}
        <div className="grid flex-1 grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2 pb-6">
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

        {/* Footer tip */}
        <div className="mt-4 pb-4 text-center text-sm text-zinc-500 font-medium">
          💡 Tip: Click any card to flip between question and answer
        </div>
      </div>
    </div>
  );
}