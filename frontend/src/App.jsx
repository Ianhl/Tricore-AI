
// // file: frontend/src/App.jsx
// import { useMemo, useState, useEffect } from "react";
// import { Routes, Route, useNavigate } from "react-router-dom";

// import CartoonBuddy from "./components/CartoonBuddy.jsx";
// import ConversationsList from "./components/ConversationsList.jsx";
// import Flashcards from "./pages/Flashcards.jsx";

// const API_BASE_URL = "http://localhost:8000";

// function InfoCard({ label, value }) {
//   return (
//     <div className="rounded-2xl border border-zinc-200 bg-white p-3 text-sm">
//       <div className="text-xs text-zinc-500">{label}</div>
//       <div className="font-semibold">{value}</div>
//     </div>
//   );
// }

// function HomePage({
//   conversations,
//   selectedConversationId,
//   loadingConversations,
//   sendingMessage,
//   handleSelectConversation,
//   handleRenameConversation,
//   createNewConversation,
//   audioUrl,
//   isPlaying,
//   setAudioUrl,
//   setIsPlaying,
//   messages,
//   prompt,
//   setPrompt,
//   send,
//   canSend,
//   onGenerateFlashcards,
//   generatingFlashcards,
// }) {
//   return (
//     <div className="h-dvh w-screen overflow-hidden bg-zinc-50 text-zinc-900">
//       {/* Top bar */}
//       <header className="sticky top-0 z-10 w-full border-b border-zinc-200 bg-white/90 backdrop-blur">
//         <div className="flex h-14 items-center justify-between px-4">
//           <div className="flex items-center gap-3">
//             <div className="grid h-9 w-9 place-items-center rounded-2xl bg-zinc-900 text-white">
//               <span className="text-sm font-bold">SP</span>
//             </div>
//             <div className="leading-tight">
//               <div className="text-sm font-semibold">Study Pilot</div>
//               <div className="text-[11px] text-zinc-500">Animated study buddy</div>
//             </div>
//           </div>

//           <div className="flex items-center gap-2">
//             {/* <div className="hidden sm:flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs text-zinc-600 shadow-sm">
//               <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
//               Backend Connected
//             </div> */}
//             <div className="rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs font-semibold text-zinc-700">
//               {conversations.length} Conversation{conversations.length !== 1 ? "s" : ""}
//             </div>
//           </div>
//         </div>
//       </header>

//       {/* Full-screen app grid */}
//       <div className="grid h-[calc(100dvh-56px)] w-full grid-cols-1 md:grid-cols-[280px_1fr]">
//         {/* Sidebar with conversations list */}
//         <aside className="hidden md:block border-r border-zinc-200 bg-white">
//           <ConversationsList
//             conversations={conversations}
//             selectedConversationId={selectedConversationId}
//             onSelectConversation={handleSelectConversation}
//             onCreateConversation={createNewConversation}
//             onRenameConversation={handleRenameConversation}
//             loading={loadingConversations}
//           />
//         </aside>

//         {/* Main content */}
//         <main className="h-full w-full overflow-hidden">
//           <div className="grid h-full grid-cols-1 gap-4 p-4 lg:grid-cols-5">
//             {/* Buddy stage */}
//             <section className="lg:col-span-3 h-full min-h-0">
//               <div className="flex h-full flex-col rounded-3xl border border-zinc-200 bg-white p-4 shadow-sm">
//                 <div className="flex-shrink-0 flex items-center justify-between">
//                   <h2 className="text-sm font-semibold">Study Buddy</h2>
//                   {/* <span className="text-xs text-zinc-500">(Cartoon buddy talking demo)</span> */}
//                 </div>

//                 <div className="mt-4 flex-1 min-h-0 overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50">
//                   <CartoonBuddy audioUrl={audioUrl} isPlaying={isPlaying} />
//                 </div>

//                 <div className="flex-shrink-0 mt-3 flex flex-wrap gap-2">
//                   {/* <button
//                     className="rounded-xl bg-zinc-900 px-3 py-2 text-sm font-semibold text-white hover:bg-zinc-800"
//                     onClick={() => {
//                       setAudioUrl("/demo.mp3");
//                       setIsPlaying(true);
//                     }}
//                   >
//                     Test Demo Audio
//                   </button> */}

//                   {/* <button
//                     className="rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-50"
//                     onClick={() => setIsPlaying(false)}
//                   >
//                     Stop
//                   </button> */}

//                   {/* <div className="ml-auto text-xs text-zinc-500 self-center hidden sm:block">
//                     Audio from: <span className="font-semibold">{audioUrl || "none"}</span>
//                   </div> */}
//                 </div>

//                 <div className="flex-shrink-0 mt-4 grid gap-3 sm:grid-cols-3">
//                   <InfoCard label="Mode" value="Explain" />
//                   <InfoCard label="Voice" value="Pilot (TTS)" />
//                   <InfoCard label="Status" value={isPlaying ? "Talking" : "Idle"} />
//                 </div>
//               </div>
//             </section>

//             {/* Console */}
//             <section className="lg:col-span-2 h-full min-h-0">
//               {selectedConversationId ? (
//                 <div className="flex h-full flex-col rounded-3xl border border-zinc-200 bg-white shadow-sm">
//                   <div className="flex-shrink-0 border-b border-zinc-200 px-4 py-3">
//                     <div className="flex items-center justify-between">
//                       <div>
//                         <h2 className="text-sm font-semibold">Lesson Console</h2>
//                         {/* <p className="text-xs text-zinc-500">Connected to FastAPI backend</p> */}
//                       </div>
//                       <button
//                         onClick={onGenerateFlashcards}
//                         disabled={generatingFlashcards || messages.length <= 1}
//                         className={[
//                           "rounded-xl px-3 py-2 text-xs font-semibold transition",
//                           generatingFlashcards || messages.length <= 1
//                             ? "cursor-not-allowed bg-zinc-200 text-zinc-500"
//                             : "bg-blue-600 text-white hover:bg-blue-700"
//                         ].join(" ")}
//                         title={messages.length <= 1 ? "Have a conversation first to generate flashcards" : "Generate flashcards from this conversation"}
//                       >
//                         {generatingFlashcards ? "Generating..." : "✨ Flashcards"}
//                       </button>
//                     </div>
//                   </div>

//                   <div className="flex-1 min-h-0 space-y-3 overflow-y-auto px-4 py-4">
//                     {messages.map((m) => (
//                       <div
//                         key={m.id}
//                         className={[
//                           "max-w-[92%] rounded-2xl px-3 py-2 text-sm leading-relaxed",
//                           m.role === "user" ? "ml-auto bg-zinc-900 text-white" : "bg-zinc-100 text-zinc-900",
//                         ].join(" ")}
//                       >
//                         {m.text}
//                       </div>
//                     ))}

//                     {sendingMessage && (
//                       <div className="max-w-[92%] rounded-2xl bg-zinc-100 px-3 py-2 text-sm text-zinc-500">
//                         <div className="flex items-center gap-2">
//                           <div className="h-2 w-2 animate-bounce rounded-full bg-zinc-400" />
//                           <div
//                             className="h-2 w-2 animate-bounce rounded-full bg-zinc-400"
//                             style={{ animationDelay: "0.1s" }}
//                           />
//                           <div
//                             className="h-2 w-2 animate-bounce rounded-full bg-zinc-400"
//                             style={{ animationDelay: "0.2s" }}
//                           />
//                         </div>
//                       </div>
//                     )}
//                   </div>

//                   <div className="flex-shrink-0 border-t border-zinc-200 p-3">
//                     <div className="flex items-end gap-2 rounded-2xl border border-zinc-200 bg-white p-2">
//                       <textarea
//                         value={prompt}
//                         onChange={(e) => setPrompt(e.target.value)}
//                         placeholder="Tell Study Pilot what you want to learn..."
//                         rows={2}
//                         className="min-h-[44px] flex-1 resize-none bg-transparent px-2 py-2 text-sm outline-none placeholder:text-zinc-400"
//                         onKeyDown={(e) => {
//                           if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) send();
//                         }}
//                         disabled={sendingMessage}
//                       />
//                       <button
//                         onClick={send}
//                         disabled={!canSend}
//                         className={[
//                           "rounded-xl px-4 py-2 text-sm font-semibold transition",
//                           canSend ? "bg-zinc-900 text-white hover:bg-zinc-800" : "cursor-not-allowed bg-zinc-200 text-zinc-500",
//                         ].join(" ")}
//                       >
//                         {sendingMessage ? "Sending..." : "Send"}
//                       </button>
//                     </div>

//                     {/* <div className="mt-2 text-xs text-zinc-500">
//                       Connected to FastAPI • Conversation ID: {selectedConversationId?.slice(0, 8)}...
//                     </div> */}
//                   </div>
//                 </div>
//               ) : (
//                 <div className="flex h-full flex-col items-center justify-center rounded-3xl border border-zinc-200 bg-white shadow-sm">
//                   <div className="text-center p-8">
//                     <div className="mb-4 text-4xl">💬</div>
//                     <h2 className="mb-2 text-xl font-semibold">No Conversation Selected</h2>
//                     <p className="mb-4 text-sm text-zinc-500">
//                       Create a new conversation to start chatting with Study Pilot
//                     </p>
//                     <button
//                       onClick={createNewConversation}
//                       disabled={loadingConversations}
//                       className="rounded-xl bg-zinc-900 px-4 py-2 text-sm font-semibold text-white hover:bg-zinc-800 disabled:bg-zinc-200 disabled:text-zinc-500"
//                     >
//                       {loadingConversations ? "Creating..." : "Start New Conversation"}
//                     </button>
//                   </div>
//                 </div>
//               )}
//             </section>
//           </div>
//         </main>
//       </div>
//     </div>
//   );
// }

// export default function App() {
//   const navigate = useNavigate();
//   const [audioUrl, setAudioUrl] = useState("");
//   const [isPlaying, setIsPlaying] = useState(false);
//   const [prompt, setPrompt] = useState("");
//   const [messages, setMessages] = useState([]);

//   const [conversations, setConversations] = useState([]);
//   const [selectedConversationId, setSelectedConversationId] = useState(null);
//   const [loadingConversations, setLoadingConversations] = useState(false);
//   const [sendingMessage, setSendingMessage] = useState(false);
//   const [generatingFlashcards, setGeneratingFlashcards] = useState(false);

//   const canSend = useMemo(() => prompt.trim().length > 0 && !sendingMessage, [prompt, sendingMessage]);

//   useEffect(() => {
//     fetchConversations();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   useEffect(() => {
//     if (selectedConversationId) {
//       loadConversationMessages(selectedConversationId);
//     } else {
//       setMessages([]);
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [selectedConversationId]);

//   const fetchConversations = async () => {
//     try {
//       const response = await fetch(`${API_BASE_URL}/conversations`);
//       const data = await response.json();

//       const sorted = data.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
//       setConversations(sorted);

//       if (!selectedConversationId && sorted.length > 0) {
//         setSelectedConversationId(sorted[0].id);
//       }
//     } catch (error) {
//       console.error("Error fetching conversations:", error);
//     }
//   };

//   const loadConversationMessages = async (conversationId) => {
//     try {
//       const response = await fetch(`${API_BASE_URL}/messages`);
//       const allMessages = await response.json();

//       const conversationMessages = allMessages
//         .filter((msg) => msg.conversation_id === conversationId)
//         .sort((a, b) => new Date(a.created_at) - new Date(b.created_at));

//       const formattedMessages = conversationMessages.map((msg) => ({
//         id: msg.id,
//         role: msg.role === "user" ? "user" : "pilot",
//         text: msg.content,
//       }));

//       if (formattedMessages.length === 0) {
//         setMessages([
//           {
//             id: crypto.randomUUID(),
//             role: "pilot",
//             text: "Hey — I'm Study Pilot. What do you want to learn today?",
//           },
//         ]);
//       } else {
//         setMessages(formattedMessages);
//       }
//     } catch (error) {
//       console.error("Error loading messages:", error);
//       setMessages([
//         {
//           id: crypto.randomUUID(),
//           role: "pilot",
//           text: "Hey — I'm Study Pilot. What do you want to learn today?",
//         },
//       ]);
//     }
//   };

//   const createNewConversation = async () => {
//     setLoadingConversations(true);
//     try {
//       console.log('Creating new conversation...');
//       const response = await fetch(`${API_BASE_URL}/conversations`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//       });

//       if (!response.ok) {
//         throw new Error(`HTTP error! status: ${response.status}`);
//       }

//       const data = await response.json();
//       console.log('Conversation created:', data);

//       await fetchConversations();
//       setSelectedConversationId(data.conversation_id);
//     } catch (error) {
//       console.error("Error creating conversation:", error);
//       alert("Failed to create conversation. Make sure your backend is running on http://localhost:8000");
//     } finally {
//       setLoadingConversations(false);
//     }
//   };

//   const handleSelectConversation = (conversationId) => {
//     setSelectedConversationId(conversationId);
//   };

//   const handleRenameConversation = async (conversationId, newTitle) => {
//     try {
//       const response = await fetch(`${API_BASE_URL}/conversations/${conversationId}/rename`, {
//         method: 'PATCH',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({
//           conversation_id: conversationId,
//           title: newTitle,
//         }),
//       });

//       if (!response.ok) {
//         throw new Error(`HTTP error! status: ${response.status}`);
//       }

//       // Refresh conversations list to show new title
//       await fetchConversations();
//     } catch (error) {
//       console.error('Error renaming conversation:', error);
//       alert('Failed to rename conversation');
//     }
//   };

//   const handleGenerateFlashcards = async () => {
//     if (!selectedConversationId) {
//       alert('Please select a conversation first');
//       return;
//     }

//     if (messages.length <= 1) {
//       alert('Please have a conversation first before generating flashcards');
//       return;
//     }

//     setGeneratingFlashcards(true);
//     try {
//       console.log('Generating flashcards for conversation:', selectedConversationId);
//       const response = await fetch(
//         `${API_BASE_URL}/conversations/${selectedConversationId}/generate-flashcards`,
//         { 
//           method: 'POST',
//           headers: { 'Content-Type': 'application/json' }
//         }
//       );

//       if (!response.ok) {
//         throw new Error(`HTTP error! status: ${response.status}`);
//       }

//       const data = await response.json();
//       console.log('Flashcards generated:', data);

//       // Navigate to flashcards page with data
//       navigate('/flashcards', { 
//         state: { 
//           flashcards: data.flashcards, 
//           summary: data.summary,
//           conversationId: selectedConversationId
//         } 
//       });
//     } catch (error) {
//       console.error('Error generating flashcards:', error);
//       alert('Failed to generate flashcards. Please try again.');
//     } finally {
//       setGeneratingFlashcards(false);
//     }
//   };

//   async function send() {
//     if (!canSend || !selectedConversationId) return;

//     const text = prompt.trim();
//     setPrompt("");
//     setSendingMessage(true);

//     const userMessage = { id: crypto.randomUUID(), role: "user", text };
//     setMessages((prev) => [...prev, userMessage]);

//     try {
//       const response = await fetch(`${API_BASE_URL}/chat`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           conversation_id: selectedConversationId,
//           message: text,
//           // mode: "explain",
//         }),
//       });

//       const data = await response.json();
//       console.log('Chat response:', data);

//       const assistantMessage = {
//         id: crypto.randomUUID(),
//         role: "pilot",
//         text: data.reply,
//       };
//       setMessages((prev) => [...prev, assistantMessage]);

//       // Refresh conversations to update auto-generated title
//       await fetchConversations();

//       // If there's an audio file, play it
//       // Only play if audio_file_path exists and is not null/empty
//       if (data.audio_file_path && data.audio_file_path.trim() !== '') {
//         console.log('Audio path from backend:', data.audio_file_path);
        
//         // If path starts with /static, it's from the backend
//         const audioPath = data.audio_file_path.startsWith('/static') 
//           ? `${API_BASE_URL}${data.audio_file_path}`
//           : data.audio_file_path;
        
//         console.log('Full audio URL:', audioPath);
//         console.log('Setting audioUrl and isPlaying to true');
        
//         // Stop any currently playing audio first
//         setIsPlaying(false);
        
//         // Small delay to ensure audio stops before new one starts
//         setTimeout(() => {
//           setAudioUrl(audioPath);
//           setIsPlaying(true);
//           console.log('Audio should now be playing');
//         }, 100);
//       } else {
//         console.log('No audio file in response');
//       }
//     } catch (error) {
//       console.error("Error sending message:", error);
//       setMessages((prev) => [
//         ...prev,
//         {
//           id: crypto.randomUUID(),
//           role: "pilot",
//           text: "Sorry, I encountered an error. Please try again.",
//         },
//       ]);
//     } finally {
//       setSendingMessage(false);
//     }
//   }

//   return (
//     <Routes>
//       <Route
//         path="/"
//         element={
//           <HomePage
//             conversations={conversations}
//             selectedConversationId={selectedConversationId}
//             loadingConversations={loadingConversations}
//             sendingMessage={sendingMessage}
//             handleSelectConversation={handleSelectConversation}
//             handleRenameConversation={handleRenameConversation}
//             createNewConversation={createNewConversation}
//             audioUrl={audioUrl}
//             isPlaying={isPlaying}
//             setAudioUrl={setAudioUrl}
//             setIsPlaying={setIsPlaying}
//             messages={messages}
//             prompt={prompt}
//             setPrompt={setPrompt}
//             send={send}
//             canSend={canSend}
//             onGenerateFlashcards={handleGenerateFlashcards}
//             generatingFlashcards={generatingFlashcards}
//           />
//         }
//       />
//       <Route path="/flashcards" element={<Flashcards />} />
//     </Routes>
//   );
// }

// file: frontend/src/App.jsx
import { useMemo, useState, useEffect } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";

import CartoonBuddy from "./components/CartoonBuddy.jsx";
import ConversationsList from "./components/ConversationsList.jsx";
import Flashcards from "./pages/Flashcards.jsx";

const API_BASE_URL = "http://localhost:8000";

function InfoCard({ label, value }) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-3 text-sm">
      <div className="text-xs text-zinc-500">{label}</div>
      <div className="font-semibold">{value}</div>
    </div>
  );
}

function HomePage({
  conversations,
  selectedConversationId,
  loadingConversations,
  sendingMessage,
  handleSelectConversation,
  handleRenameConversation,
  createNewConversation,
  audioUrl,
  isPlaying,
  setAudioUrl,
  setIsPlaying,
  messages,
  prompt,
  setPrompt,
  send,
  canSend,
  onGenerateFlashcards,
  generatingFlashcards,
  currentMode,
  formatModeName,
}) {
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
              Backend Connected
            </div>
            <div className="rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs font-semibold text-zinc-700">
              {conversations.length} Conversation{conversations.length !== 1 ? "s" : ""}
            </div>
          </div>
        </div>
      </header>

      {/* Full-screen app grid */}
      <div className="grid h-[calc(100dvh-56px)] w-full grid-cols-1 md:grid-cols-[280px_1fr]">
        {/* Sidebar with conversations list */}
        <aside className="hidden md:block border-r border-zinc-200 bg-white">
          <ConversationsList
            conversations={conversations}
            selectedConversationId={selectedConversationId}
            onSelectConversation={handleSelectConversation}
            onCreateConversation={createNewConversation}
            onRenameConversation={handleRenameConversation}
            loading={loadingConversations}
          />
        </aside>

        {/* Main content */}
        <main className="h-full w-full overflow-hidden">
          <div className="grid h-full grid-cols-1 gap-4 p-4 lg:grid-cols-5">
            {/* Buddy stage */}
            <section className="lg:col-span-3 h-full min-h-0">
              <div className="flex h-full flex-col rounded-3xl border border-zinc-200 bg-white p-4 shadow-sm">
                <div className="flex-shrink-0 flex items-center justify-between">
                  <h2 className="text-sm font-semibold">Pilot Stage</h2>
                  <span className="text-xs text-zinc-500">(Cartoon buddy talking demo)</span>
                </div>

                <div className="mt-4 flex-1 min-h-0 overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50">
                  <CartoonBuddy audioUrl={audioUrl} isPlaying={isPlaying} />
                </div>

                <div className="flex-shrink-0 mt-3 flex flex-wrap gap-2">
                  {/* <button
                    className="rounded-xl bg-zinc-900 px-3 py-2 text-sm font-semibold text-white hover:bg-zinc-800"
                    onClick={() => {
                      setAudioUrl("/demo.mp3");
                      setIsPlaying(true);
                    }}
                  >
                    Test Demo Audio
                  </button> */}

                  {/* <button
                    className="rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-50"
                    onClick={() => setIsPlaying(false)}
                  >
                    Stop
                  </button>

                  <div className="ml-auto text-xs text-zinc-500 self-center hidden sm:block">
                    Audio from: <span className="font-semibold">{audioUrl || "none"}</span>
                  </div> */}
                </div>

                <div className="flex-shrink-0 mt-4 grid gap-3 sm:grid-cols-3">
                  <InfoCard label="Mode" value={formatModeName(currentMode)} />
                  <InfoCard label="Voice" value="Pilot (TTS)" />
                  <InfoCard label="Status" value={isPlaying ? "Talking" : "Idle"} />
                </div>
              </div>
            </section>

            {/* Console */}
            <section className="lg:col-span-2 h-full min-h-0">
              {selectedConversationId ? (
                <div className="flex h-full flex-col rounded-3xl border border-zinc-200 bg-white shadow-sm">
                  <div className="flex-shrink-0 border-b border-zinc-200 px-4 py-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div>
                          <h2 className="text-sm font-semibold">Lesson Console</h2>
                          
                        </div>
                        
                      </div>
                      <button
                        onClick={onGenerateFlashcards}
                        disabled={generatingFlashcards || messages.length <= 1}
                        className={[
                          "rounded-xl px-3 py-2 text-xs font-semibold transition",
                          generatingFlashcards || messages.length <= 1
                            ? "cursor-not-allowed bg-zinc-200 text-zinc-500"
                            : "bg-blue-600 text-white hover:bg-blue-700"
                        ].join(" ")}
                        title={messages.length <= 1 ? "Have a conversation first to generate flashcards" : "Generate flashcards from this conversation"}
                      >
                        {generatingFlashcards ? "Generating..." : "✨ Flashcards"}
                      </button>
                    </div>
                  </div>

                  <div className="flex-1 min-h-0 space-y-3 overflow-y-auto px-4 py-4">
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

                    {sendingMessage && (
                      <div className="max-w-[92%] rounded-2xl bg-zinc-100 px-3 py-2 text-sm text-zinc-500">
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-2 animate-bounce rounded-full bg-zinc-400" />
                          <div
                            className="h-2 w-2 animate-bounce rounded-full bg-zinc-400"
                            style={{ animationDelay: "0.1s" }}
                          />
                          <div
                            className="h-2 w-2 animate-bounce rounded-full bg-zinc-400"
                            style={{ animationDelay: "0.2s" }}
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex-shrink-0 border-t border-zinc-200 p-3">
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
                        disabled={sendingMessage}
                      />
                      <button
                        onClick={send}
                        disabled={!canSend}
                        className={[
                          "rounded-xl px-4 py-2 text-sm font-semibold transition",
                          canSend ? "bg-zinc-900 text-white hover:bg-zinc-800" : "cursor-not-allowed bg-zinc-200 text-zinc-500",
                        ].join(" ")}
                      >
                        {sendingMessage ? "Sending..." : "Send"}
                      </button>
                    </div>

                    <div className="mt-2 text-xs text-zinc-500">
                      Connected to FastAPI • Conversation ID: {selectedConversationId?.slice(0, 8)}...
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex h-full flex-col items-center justify-center rounded-3xl border border-zinc-200 bg-white shadow-sm">
                  <div className="text-center p-8">
                    <div className="mb-4 text-4xl">💬</div>
                    <h2 className="mb-2 text-xl font-semibold">No Conversation Selected</h2>
                    <p className="mb-4 text-sm text-zinc-500">
                      Create a new conversation to start chatting with Study Pilot
                    </p>
                    <button
                      onClick={createNewConversation}
                      disabled={loadingConversations}
                      className="rounded-xl bg-zinc-900 px-4 py-2 text-sm font-semibold text-white hover:bg-zinc-800 disabled:bg-zinc-200 disabled:text-zinc-500"
                    >
                      {loadingConversations ? "Creating..." : "Start New Conversation"}
                    </button>
                  </div>
                </div>
              )}
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  const navigate = useNavigate();
  const [audioUrl, setAudioUrl] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  const [prompt, setPrompt] = useState("");
  const [messages, setMessages] = useState([]);

  const [conversations, setConversations] = useState([]);
  const [selectedConversationId, setSelectedConversationId] = useState(null);
  const [currentMode, setCurrentMode] = useState("study-buddy");
  const [loadingConversations, setLoadingConversations] = useState(false);
  const [sendingMessage, setSendingMessage] = useState(false);
  const [generatingFlashcards, setGeneratingFlashcards] = useState(false);

  const canSend = useMemo(() => prompt.trim().length > 0 && !sendingMessage, [prompt, sendingMessage]);

  // Available modes - must match backend AVAILABLE_MODES
  const AVAILABLE_MODES = [
    "study-buddy",
    "mr-broke",
    "captain-quizhook",
    "gym-bro",
    "detective-chalk",
    "sleep-deprived-grad",
    "customer-support",
    "un-paid-intern"
  ];

  // Get mode from UUID (must match backend logic EXACTLY)
  const getModeFromUUID = (uuid) => {
    if (!uuid) return "study-buddy";
    
    // Convert UUID to integer (match backend's simple approach)
    const uuidStr = uuid.toString().replace(/-/g, '');
    
    // Convert hex string to BigInt to handle large numbers
    const uuidInt = BigInt('0x' + uuidStr);
    
    // Use modulo to select mode (match backend exactly)
    const modeIndex = Number(uuidInt % BigInt(AVAILABLE_MODES.length));
    return AVAILABLE_MODES[modeIndex];
  };

  // Format mode name for display
  const formatModeName = (mode) => {
    return mode.split('-').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  };

  useEffect(() => {
    fetchConversations();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (selectedConversationId) {
      loadConversationMessages(selectedConversationId);
      // Update current mode based on conversation UUID
      const mode = getModeFromUUID(selectedConversationId);
      setCurrentMode(mode);
      console.log(`Conversation ${selectedConversationId} is using mode: ${mode}`);
    } else {
      setMessages([]);
      setCurrentMode("study-buddy");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedConversationId]);

  const fetchConversations = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/conversations`);
      const data = await response.json();

      const sorted = data.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
      setConversations(sorted);

      if (!selectedConversationId && sorted.length > 0) {
        setSelectedConversationId(sorted[0].id);
      }
    } catch (error) {
      console.error("Error fetching conversations:", error);
    }
  };

  const loadConversationMessages = async (conversationId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/messages`);
      const allMessages = await response.json();

      const conversationMessages = allMessages
        .filter((msg) => msg.conversation_id === conversationId)
        .sort((a, b) => new Date(a.created_at) - new Date(b.created_at));

      const formattedMessages = conversationMessages.map((msg) => ({
        id: msg.id,
        role: msg.role === "user" ? "user" : "pilot",
        text: msg.content,
      }));

      if (formattedMessages.length === 0) {
        setMessages([
          {
            id: crypto.randomUUID(),
            role: "pilot",
            text: "Hey — I'm Study Pilot. What do you want to learn today?",
          },
        ]);
      } else {
        setMessages(formattedMessages);
      }
    } catch (error) {
      console.error("Error loading messages:", error);
      setMessages([
        {
          id: crypto.randomUUID(),
          role: "pilot",
          text: "Hey — I'm Study Pilot. What do you want to learn today?",
        },
      ]);
    }
  };

  const createNewConversation = async () => {
    setLoadingConversations(true);
    try {
      console.log('Creating new conversation...');
      const response = await fetch(`${API_BASE_URL}/conversations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log('Conversation created:', data);

      await fetchConversations();
      setSelectedConversationId(data.conversation_id);
    } catch (error) {
      console.error("Error creating conversation:", error);
      alert("Failed to create conversation. Make sure your backend is running on http://localhost:8000");
    } finally {
      setLoadingConversations(false);
    }
  };

  const handleSelectConversation = (conversationId) => {
    setSelectedConversationId(conversationId);
  };

  const handleRenameConversation = async (conversationId, newTitle) => {
    try {
      const response = await fetch(`${API_BASE_URL}/conversations/${conversationId}/rename`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          conversation_id: conversationId,
          title: newTitle,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      // Refresh conversations list to show new title
      await fetchConversations();
    } catch (error) {
      console.error('Error renaming conversation:', error);
      alert('Failed to rename conversation');
    }
  };

  const handleGenerateFlashcards = async () => {
    if (!selectedConversationId) {
      alert('Please select a conversation first');
      return;
    }

    if (messages.length <= 1) {
      alert('Please have a conversation first before generating flashcards');
      return;
    }

    setGeneratingFlashcards(true);
    try {
      console.log('Generating flashcards for conversation:', selectedConversationId);
      const response = await fetch(
        `${API_BASE_URL}/conversations/${selectedConversationId}/generate-flashcards`,
        { 
          method: 'POST',
          headers: { 'Content-Type': 'application/json' }
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log('Flashcards generated:', data);

      // Navigate to flashcards page with data
      navigate('/flashcards', { 
        state: { 
          flashcards: data.flashcards, 
          summary: data.summary,
          conversationId: selectedConversationId
        } 
      });
    } catch (error) {
      console.error('Error generating flashcards:', error);
      alert('Failed to generate flashcards. Please try again.');
    } finally {
      setGeneratingFlashcards(false);
    }
  };

  async function send() {
    if (!canSend || !selectedConversationId) return;

    const text = prompt.trim();
    setPrompt("");
    setSendingMessage(true);

    const userMessage = { id: crypto.randomUUID(), role: "user", text };
    setMessages((prev) => [...prev, userMessage]);

    try {
      const response = await fetch(`${API_BASE_URL}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          conversation_id: selectedConversationId,
          message: text,
        }),
      });

      const data = await response.json();
      console.log('Chat response:', data);

      const assistantMessage = {
        id: crypto.randomUUID(),
        role: "pilot",
        text: data.reply,
      };
      setMessages((prev) => [...prev, assistantMessage]);

      // Refresh conversations to update auto-generated title
      await fetchConversations();

      // If there's an audio file, play it
      // Only play if audio_file_path exists and is not null/empty
      if (data.audio_file_path && data.audio_file_path.trim() !== '') {
        console.log('Audio path from backend:', data.audio_file_path);
        
        // If path starts with /static, it's from the backend
        const audioPath = data.audio_file_path.startsWith('/static') 
          ? `${API_BASE_URL}${data.audio_file_path}`
          : data.audio_file_path;
        
        console.log('Full audio URL:', audioPath);
        console.log('Setting audioUrl and isPlaying to true');
        
        // Stop any currently playing audio first
        setIsPlaying(false);
        
        // Small delay to ensure audio stops before new one starts
        setTimeout(() => {
          setAudioUrl(audioPath);
          setIsPlaying(true);
          console.log('Audio should now be playing');
        }, 100);
      } else {
        console.log('No audio file in response');
      }
    } catch (error) {
      console.error("Error sending message:", error);
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "pilot",
          text: "Sorry, I encountered an error. Please try again.",
        },
      ]);
    } finally {
      setSendingMessage(false);
    }
  }

  return (
    <Routes>
      <Route
        path="/"
        element={
          <HomePage
            conversations={conversations}
            selectedConversationId={selectedConversationId}
            loadingConversations={loadingConversations}
            sendingMessage={sendingMessage}
            handleSelectConversation={handleSelectConversation}
            handleRenameConversation={handleRenameConversation}
            createNewConversation={createNewConversation}
            audioUrl={audioUrl}
            isPlaying={isPlaying}
            setAudioUrl={setAudioUrl}
            setIsPlaying={setIsPlaying}
            messages={messages}
            prompt={prompt}
            setPrompt={setPrompt}
            send={send}
            canSend={canSend}
            onGenerateFlashcards={handleGenerateFlashcards}
            generatingFlashcards={generatingFlashcards}
            currentMode={currentMode}
            formatModeName={formatModeName}
          />
        }
      />
      <Route path="/flashcards" element={<Flashcards />} />
    </Routes>
  );
}