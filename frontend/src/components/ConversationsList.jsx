// file: src/components/ConversationsList.jsx
import { useState } from "react";

export default function ConversationsList({ 
  conversations, 
  selectedConversationId, 
  onSelectConversation, 
  onCreateConversation,
  loading 
}) {
  const [isCreating, setIsCreating] = useState(false);

  const handleCreate = async () => {
    setIsCreating(true);
    await onCreateConversation();
    setIsCreating(false);
  };

  // Format date helper
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMs = now - date;
    const diffInHours = diffInMs / (1000 * 60 * 60);
    
    if (diffInHours < 24) {
      return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    } else if (diffInHours < 48) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
  };

  return (
    <div className="flex h-full flex-col p-3">
      {/* Header with new conversation button */}
      <div className="mb-3">
        <button
          onClick={handleCreate}
          disabled={isCreating || loading}
          className={[
            "w-full rounded-xl px-3 py-2.5 text-sm font-semibold transition",
            isCreating || loading
              ? "cursor-not-allowed bg-zinc-200 text-zinc-500"
              : "bg-zinc-900 text-white hover:bg-zinc-800",
          ].join(" ")}
        >
          {isCreating ? "Creating..." : "+ New Conversation"}
        </button>
      </div>

      {/* Conversations list */}
      <div className="flex-1 space-y-1 overflow-auto">
        <div className="mb-2 px-2 text-xs font-semibold text-zinc-500">
          CONVERSATIONS
        </div>
        
        {conversations.length === 0 ? (
          <div className="rounded-xl bg-zinc-50 p-4 text-center text-sm text-zinc-500">
            No conversations yet. Create one to get started!
          </div>
        ) : (
          conversations.map((convo) => (
            <button
              key={convo.id}
              onClick={() => onSelectConversation(convo.id)}
              className={[
                "w-full rounded-xl px-3 py-2.5 text-left text-sm transition",
                selectedConversationId === convo.id
                  ? "bg-zinc-900 text-white"
                  : "text-zinc-700 hover:bg-zinc-100",
              ].join(" ")}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1 truncate">
                  <div className="font-medium">
                    {convo.description}
                  </div>
                  <div 
                    className={[
                      "mt-0.5 text-xs",
                      selectedConversationId === convo.id
                        ? "text-zinc-300"
                        : "text-zinc-500"
                    ].join(" ")}
                  >
                    {formatDate(convo.created_at)}
                  </div>
                </div>
              </div>
            </button>
          ))
        )}
      </div>

      {/* Footer tip */}
      <div className="mt-auto pt-3">
        {/* <div className="rounded-2xl border border-zinc-200 bg-white p-3 text-xs text-zinc-600">
          Tip: press <span className="font-semibold">⌘/Ctrl + Enter</span> to send.
        </div> */}
      </div>
    </div>
  );
}