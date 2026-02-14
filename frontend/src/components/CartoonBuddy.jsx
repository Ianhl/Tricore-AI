// // file: src/components/CartoonBuddy.jsx
// import { useEffect, useMemo, useRef, useState } from "react";

// export default function CartoonBuddy({ audioUrl, isPlaying }) {
//   const audioRef = useRef(null);

//   const rafRef = useRef(null);
//   const audioCtxRef = useRef(null);
//   const analyserRef = useRef(null);
//   const dataRef = useRef(null);
//   const sourceRef = useRef(null);

//   const [mouth, setMouth] = useState("CLOSED"); // CLOSED | SMALL | OPEN
//   const [error, setError] = useState("");
//   const [, setRmsValue] = useState(0);

//   const mouthClass = useMemo(() => {
//     if (mouth === "OPEN") return "h-10 w-16 rounded-full";
//     if (mouth === "SMALL") return "h-6 w-14 rounded-full";
//     return "h-2 w-16 rounded-full";
//   }, [mouth]);

//   function stopLoop() {
//     if (rafRef.current) cancelAnimationFrame(rafRef.current);
//     rafRef.current = null;
//     setMouth("CLOSED");
//     setRmsValue(0);
//   }

//   async function ensureAudioGraph() {
//     const el = audioRef.current;
//     if (!el) return;

//     const Ctx = window.AudioContext || window.webkitAudioContext;
//     if (!audioCtxRef.current) audioCtxRef.current = new Ctx();

//     const ctx = audioCtxRef.current;
//     if (ctx.state === "suspended") await ctx.resume();

//     if (!analyserRef.current) {
//       const analyser = ctx.createAnalyser();
//       analyser.fftSize = 1024;
//       analyserRef.current = analyser;
//       dataRef.current = new Uint8Array(analyser.frequencyBinCount);
//     }

//     if (!sourceRef.current) {
//       sourceRef.current = ctx.createMediaElementSource(el);
//       sourceRef.current.connect(analyserRef.current);
//       analyserRef.current.connect(ctx.destination);
//     }
//   }

//   function startLoop() {
//     const analyser = analyserRef.current;
//     const data = dataRef.current;
//     if (!analyser || !data) return;

//     const tick = () => {
//       analyser.getByteTimeDomainData(data);

//       let sum = 0;
//       for (let i = 0; i < data.length; i++) {
//         const v = (data[i] - 128) / 128;
//         sum += v * v;
//       }
//       const rms = Math.sqrt(sum / data.length);
//       setRmsValue(rms);

//       const next = rms > 0.06 ? "OPEN" : rms > 0.025 ? "SMALL" : "CLOSED";
//       setMouth(next);

//       rafRef.current = requestAnimationFrame(tick);
//     };

//     rafRef.current = requestAnimationFrame(tick);
//   }

//   useEffect(() => {
//     const el = audioRef.current;
//     if (!el) return;

//     setError("");

//     (async () => {
//       try {
//         if (!audioUrl) {
//           el.pause();
//           stopLoop();
//           return;
//         }

//         el.src = audioUrl;
//         el.load();

//         if (isPlaying) {
//           await ensureAudioGraph();
//           el.currentTime = 0;
//           await el.play();

//           stopLoop();
//           startLoop();
//         } else {
//           el.pause();
//           stopLoop();
//         }
//       } catch (e) {
//         setError(String(e));
//         stopLoop();
//       }
//     })();

//     return () => stopLoop();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [audioUrl, isPlaying]);

//   return (
//     <div className="relative h-full w-full">
//       <div className="mx-auto mt-6 grid w-full max-w-xl place-items-center">
//         <div className="relative grid h-72 w-72 place-items-center rounded-[3rem] border border-zinc-200 bg-white shadow-sm">
//           <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-b from-zinc-50 to-white" />

//           <div className="relative grid place-items-center">
//             <div className="flex gap-10">
//               <div className="h-8 w-8 rounded-full bg-zinc-900" />
//               <div className="h-8 w-8 rounded-full bg-zinc-900" />
//             </div>

//             <div className="mt-4 flex gap-16 opacity-50">
//               <div className="h-3 w-6 rounded-full bg-zinc-300" />
//               <div className="h-3 w-6 rounded-full bg-zinc-300" />
//             </div>

//             <div className="mt-8 flex items-center justify-center">
//               <div className={`bg-zinc-900 transition-all duration-75 ${mouthClass}`} />
//             </div>

//             {error ? (
//               <div className="mt-4 max-w-[240px] text-center text-xs text-red-600">
//                 Audio error: {error}
//               </div>
//             ) : null}
//           </div>
//         </div>

//         {/* TEMP controls (keep while debugging) */}
//         <div className="mt-3 w-full max-w-xl">
//           <audio ref={audioRef} controls preload="auto" className="w-full" />
//         </div>
//       </div>
//     </div>
//   );
// }


// file: src/components/CartoonBuddy.jsx
import { useEffect, useMemo, useRef, useState } from "react";

export default function CartoonBuddy({ audioUrl, isPlaying }) {
  const audioRef = useRef(null);
  const rafRef = useRef(null);
  const audioCtxRef = useRef(null);
  const analyserRef = useRef(null);
  const dataRef = useRef(null);
  const sourceRef = useRef(null);

  const [mouth, setMouth] = useState("CLOSED");
  const [eyeState, setEyeState] = useState("NORMAL"); // NORMAL | BLINK
  const [error, setError] = useState("");
  const [rmsValue, setRmsValue] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Natural blinking
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      if (Math.random() > 0.7) {
        setEyeState("BLINK");
        setTimeout(() => setEyeState("NORMAL"), 120);
      }
    }, 3500);
    return () => clearInterval(blinkInterval);
  }, []);

  const mouthClass = useMemo(() => {
    if (mouth === "OPEN") return "h-10 w-16 rounded-full";
    if (mouth === "SMALL") return "h-6 w-14 rounded-full";
    return "h-2 w-16 rounded-full";
  }, [mouth]);

  const eyeClass = eyeState === "BLINK" ? "h-1 w-8" : "h-8 w-8";

  function stopLoop() {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
    setMouth("CLOSED");
    setRmsValue(0);
  }

  async function ensureAudioGraph() {
    const el = audioRef.current;
    if (!el) return;

    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!audioCtxRef.current) audioCtxRef.current = new Ctx();

    const ctx = audioCtxRef.current;
    if (ctx.state === "suspended") await ctx.resume();

    if (!analyserRef.current) {
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 1024;
      analyserRef.current = analyser;
      dataRef.current = new Uint8Array(analyser.frequencyBinCount);
    }

    if (!sourceRef.current) {
      sourceRef.current = ctx.createMediaElementSource(el);
      sourceRef.current.connect(analyserRef.current);
      analyserRef.current.connect(ctx.destination);
    }
  }

  function startLoop() {
    const analyser = analyserRef.current;
    const data = dataRef.current;
    if (!analyser || !data) return;

    const tick = () => {
      analyser.getByteTimeDomainData(data);

      let sum = 0;
      for (let i = 0; i < data.length; i++) {
        const v = (data[i] - 128) / 128;
        sum += v * v;
      }
      const rms = Math.sqrt(sum / data.length);
      setRmsValue(rms);

      const next = rms > 0.06 ? "OPEN" : rms > 0.025 ? "SMALL" : "CLOSED";
      setMouth(next);

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
  }

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;

    setError("");

    (async () => {
      try {
        if (!audioUrl) {
          el.pause();
          stopLoop();
          return;
        }

        el.src = audioUrl;
        el.load();

        if (isPlaying) {
          await ensureAudioGraph();
          el.currentTime = 0;
          await el.play();

          stopLoop();
          startLoop();
        } else {
          el.pause();
          stopLoop();
        }
      } catch (e) {
        setError(String(e));
        stopLoop();
      }
    })();

    return () => stopLoop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [audioUrl, isPlaying]);

  return (
    <div className="relative h-full w-full">
      <div className="mx-auto mt-6 grid w-full max-w-xl place-items-center">
        <div
          className={`relative grid h-72 w-72 place-items-center rounded-[3rem] border border-zinc-200 bg-white shadow-sm transition-transform duration-200 ${
            isHovered ? "scale-105" : ""
          }`}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          style={{ cursor: "pointer" }}
        >
          <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-b from-zinc-50 to-white" />

          {/* Subtle rosy cheeks when talking loudly */}
          {rmsValue > 0.08 && (
            <>
              <div className="absolute left-12 top-32 h-6 w-6 rounded-full bg-pink-200/40 blur-sm" />
              <div className="absolute right-12 top-32 h-6 w-6 rounded-full bg-pink-200/40 blur-sm" />
            </>
          )}

          <div className="relative grid place-items-center">
            {/* Eyes */}
            <div className="flex gap-10">
              <div className={`rounded-full bg-zinc-900 transition-all duration-100 ${eyeClass}`}>
                {/* Pupils that follow hover slightly */}
                {eyeState === "NORMAL" && (
                  <div
                    className="relative h-full w-full transition-transform duration-200"
                    style={{
                      transform: isHovered ? "translateX(2px)" : "translateX(-1px)",
                    }}
                  >
                    <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" />
                  </div>
                )}
              </div>
              <div className={`rounded-full bg-zinc-900 transition-all duration-100 ${eyeClass}`}>
                {eyeState === "NORMAL" && (
                  <div
                    className="relative h-full w-full transition-transform duration-200"
                    style={{
                      transform: isHovered ? "translateX(2px)" : "translateX(-1px)",
                    }}
                  >
                    <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" />
                  </div>
                )}
              </div>
            </div>

            {/* Eyebrows */}
            <div className="mt-4 flex gap-16 opacity-50">
              <div className="h-3 w-6 rounded-full bg-zinc-300" />
              <div className="h-3 w-6 rounded-full bg-zinc-300" />
            </div>

            {/* Mouth */}
            <div className="mt-8 flex items-center justify-center">
              <div className={`bg-zinc-900 transition-all duration-75 ${mouthClass}`} />
            </div>

            {error ? (
              <div className="mt-4 max-w-[240px] text-center text-xs text-red-600">
                Audio error: {error}
              </div>
            ) : null}
          </div>
        </div>

        <div className="mt-3 w-full max-w-xl">
          <audio ref={audioRef} controls preload="auto" className="w-full" crossOrigin="anonymous"/>
        </div>

        {/* Subtle status indicator */}
        {/* {isPlaying && (
          <div className="mt-2 text-xs text-zinc-400">
            {rmsValue > 0.08 ? "🎤" : rmsValue > 0.03 ? "💬" : "..."}
          </div>
        )} */}
      </div>
    </div>
  );
}