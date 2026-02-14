// file: src/App.jsx
import { useMemo, useState } from "react";
import CartoonBuddy from "./components/CartoonBuddy.jsx";

function InfoCard({ label, value }) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-3 text-sm">
      <div className="text-xs text-zinc-500">{label}</div>
      <div className="font-semibold">{value}</div>
    </div>
  );
}

function NavItem({ label, active = false }) {
  return (
    <button
      className={[
        "w-full rounded-xl px-3 py-2 text-left text-sm font-medium transition",
        active ? "bg-zinc-900 text-white" : "text-zinc-700 hover:bg-zinc-100",
      ].join(" ")}
    >
      {label}
    </button>
  );
}

export default function App() {
  const [audioUrl, setAudioUrl] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);

  const [prompt, setPrompt] = useState("");
  const [messages, setMessages] = useState([
    { id: crypto.randomUUID(), role: "pilot", text: "Hey — I’m Study Pilot. What do you want to learn today?" },
  ]);

  const canSend = useMemo(() => prompt.trim().length > 0, [prompt]);

  function send() {
    if (!canSend) return;
    const text = prompt.trim();
    setPrompt("");

    setMessages((prev) => [
      ...prev,
      { id: crypto.randomUUID(), role: "user", text },
      { id: crypto.randomUUID(), role: "pilot", text: "Nice. Next we’ll wire this to FastAPI + audio." },
    ]);
  }

  return (
    <div className="h-dvh w-screen overflow-hidden bg-zinc-50 text-zinc-900">
      {/* Top bar */}
      <header className="sticky top-0 z-10 w-full border-b border-zinc-200 bg-white/90 backdrop-blur">
        <div className="flex h-14 items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-2xl bg-zinc-900 text-white">
              <span className="text-sm font-bold">SP</span>
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold">Study Pilot</div>
              <div className="text-[11px] text-zinc-500">Animated study buddy</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs text-zinc-600 shadow-sm">
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
              Demo Ready
            </div>
            <button className="rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs font-semibold text-zinc-700 hover:bg-zinc-100">
              Connect Backend
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen app grid */}
      <div className="grid h-[calc(100dvh-56px)] w-full grid-cols-1 md:grid-cols-[280px_1fr]">
        {/* Sidebar */}
        <aside className="hidden md:block border-r border-zinc-200 bg-white">
          <div className="flex h-full flex-col p-3">
            <div className="mb-3 rounded-2xl border border-zinc-200 bg-zinc-50 p-3">
              <div className="text-xs text-zinc-500">Today</div>
              <div className="mt-1 text-sm font-semibold">Focus Session</div>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <div className="rounded-xl bg-white p-2 text-xs">
                  <div className="text-zinc-500">Streak</div>
                  <div className="font-semibold">3 days</div>
                </div>
                <div className="rounded-xl bg-white p-2 text-xs">
                  <div className="text-zinc-500">Goal</div>
                  <div className="font-semibold">45 min</div>
                </div>
              </div>
            </div>

            <div className="space-y-1">
              <NavItem label="Dashboard" active />
              {/* <NavItem label="Study Session" />
              <NavItem label="Flashcards" />
              <NavItem label="Planner" />
              <NavItem label="Settings" /> */}
            </div>

            <div className="mt-auto pt-3">
              <div className="rounded-2xl border border-zinc-200 bg-white p-3 text-xs text-zinc-600">
                Tip: press <span className="font-semibold">⌘/Ctrl + Enter</span> to send.
              </div>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main className="h-full w-full overflow-hidden">
          <div className="grid h-full grid-cols-1 gap-4 p-4 lg:grid-cols-5">
            {/* Buddy stage */}
            <section className="lg:col-span-3 h-full">
              <div className="flex h-full flex-col rounded-3xl border border-zinc-200 bg-white p-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-semibold">Pilot Stage</h2>
                  <span className="text-xs text-zinc-500">(Cartoon buddy talking demo)</span>
                </div>

                {/* ✅ STEP: Replace placeholder with CartoonBuddy */}
                <div className="mt-4 flex-1 overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50">
                  <CartoonBuddy audioUrl={audioUrl} isPlaying={isPlaying} />
                </div>

                {/* ✅ STEP: Add Start/Stop demo controls */}
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    className="rounded-xl bg-zinc-900 px-3 py-2 text-sm font-semibold text-white hover:bg-zinc-800"
                    onClick={() => {
                      // Put demo.mp3 in: /public/demo.mp3
                      setAudioUrl("/demo.mp3");
                      setIsPlaying(true);
                    }}
                  >
                    Start Talking
                  </button>

                  <button
                    className="rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-50"
                    onClick={() => setIsPlaying(false)}
                  >
                    Stop
                  </button>

                  <div className="ml-auto text-xs text-zinc-500 self-center">
                    Add an audio file at <span className="font-semibold">public/demo.mp3</span>
                  </div>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <InfoCard label="Mode" value="Explain" />
                  <InfoCard label="Voice" value="Pilot (TTS later)" />
                  <InfoCard label="Status" value={isPlaying ? "Talking" : "Idle"} />
                </div>
              </div>
            </section>

            {/* Console */}
            <section className="lg:col-span-2 h-full">
              <div className="flex h-full flex-col rounded-3xl border border-zinc-200 bg-white shadow-sm">
                <div className="border-b border-zinc-200 px-4 py-3">
                  <h2 className="text-sm font-semibold">Lesson Console</h2>
                  <p className="text-xs text-zinc-500">Text now; FastAPI + LLM next.</p>
                </div>

                <div className="flex-1 space-y-3 overflow-auto px-4 py-4">
                  {messages.map((m) => (
                    <div
                      key={m.id}
                      className={[
                        "max-w-[92%] rounded-2xl px-3 py-2 text-sm leading-relaxed",
                        m.role === "user" ? "ml-auto bg-zinc-900 text-white" : "bg-zinc-100 text-zinc-900",
                      ].join(" ")}
                    >
                      {m.text}
                    </div>
                  ))}
                </div>

                <div className="border-t border-zinc-200 p-3">
                  <div className="flex items-end gap-2 rounded-2xl border border-zinc-200 bg-white p-2">
                    <textarea
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      placeholder="Tell Study Pilot what you want to learn..."
                      rows={2}
                      className="min-h-[44px] flex-1 resize-none bg-transparent px-2 py-2 text-sm outline-none placeholder:text-zinc-400"
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) send();
                      }}
                    />
                    <button
                      onClick={send}
                      disabled={!canSend}
                      className={[
                        "rounded-xl px-4 py-2 text-sm font-semibold transition",
                        canSend
                          ? "bg-zinc-900 text-white hover:bg-zinc-800"
                          : "cursor-not-allowed bg-zinc-200 text-zinc-500",
                      ].join(" ")}
                    >
                      Send
                    </button>
                  </div>

                  <div className="mt-2 text-xs text-zinc-500">
                    Next: wire <span className="font-semibold">POST /api/chat</span> (FastAPI) → return text + audioUrl.
                  </div>
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}