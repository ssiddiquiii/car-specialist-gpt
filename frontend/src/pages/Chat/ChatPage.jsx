import { useChatStore } from "../../store/chatStore";
import ChatWindow from "../../components/ChatWindow/ChatWindow";
import ChatInput from "../../components/ChatInput/ChatInput";

const QUICK_PROMPTS = [
  {
    label: "P0171 Check Engine",
    prompt: "My 2016 Toyota Corolla has code P0171 (System Too Lean Bank 1) and a rough idle at stoplights. What should I inspect first?",
  },
  {
    label: "Brake Squeal",
    prompt: "My 2018 Honda Civic makes a high-pitched metallic squeal when braking lightly at low speeds. Is it safe to drive?",
  },
  {
    label: "Won't Start (Click)",
    prompt: "My car won't start—when I turn the key I hear a single loud click and lights dim slightly. How do I test battery vs. starter?",
  },
  {
    label: "Overheating in Traffic",
    prompt: "My temperature gauge rises while idling in traffic and drops back to normal at highway speed. What are the likely causes?",
  },
];

/* ─── Minimal Welcome State (Claude / ChatGPT style) ────── */
function WelcomeScreen({ onSelectPrompt, disabled }) {
  return (
    <div style={{
      flex: 1,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "24px 20px",
      textAlign: "center",
    }}>
      <div style={{ maxWidth: "620px", width: "100%", animation: "fadeUp 0.3s ease both" }}>
        <h1 style={{
          fontSize: "clamp(26px, 4vw, 36px)",
          fontWeight: 700,
          color: "var(--text-primary)",
          letterSpacing: "-0.03em",
          marginBottom: "12px",
          lineHeight: 1.25,
        }}>
          What's happening with your car?
        </h1>
        <p style={{
          fontSize: "15px",
          color: "var(--text-secondary)",
          lineHeight: 1.6,
          margin: "0 0 24px",
        }}>
          Ask any question about vehicle diagnostics, engine codes, symptoms, or maintenance advice.
        </p>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "10px",
          textAlign: "left",
        }}>
          {QUICK_PROMPTS.map((item) => (
            <button
              key={item.label}
              type="button"
              disabled={disabled}
              onClick={() => onSelectPrompt(item.prompt)}
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border-subtle)",
                borderRadius: "12px",
                padding: "12px 14px",
                cursor: disabled ? "not-allowed" : "pointer",
                fontFamily: "inherit",
                textAlign: "left",
                transition: "border-color 0.15s ease, box-shadow 0.15s ease, transform 0.15s ease",
                boxShadow: "var(--shadow-sm)",
                opacity: disabled ? 0.55 : 1,
              }}
              onMouseEnter={(e) => {
                if (!disabled) {
                  e.currentTarget.style.borderColor = "var(--accent)";
                  e.currentTarget.style.boxShadow = "var(--shadow-md)";
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--border-subtle)";
                e.currentTarget.style.boxShadow = "var(--shadow-sm)";
              }}
            >
              <div style={{
                fontSize: "12px",
                fontWeight: 600,
                color: "var(--accent)",
                marginBottom: "4px",
              }}>
                {item.label}
              </div>
              <div style={{
                fontSize: "12.5px",
                color: "var(--text-secondary)",
                lineHeight: 1.45,
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
              }}>
                {item.prompt}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── ChatPage ───────────────────────────────────────────── */
function ChatPage() {
  const { getActiveConversation, sendMessage, isTyping, dualResponse } = useChatStore();
  const activeConv = getActiveConversation();
  const hasMessages = (activeConv?.messages?.length ?? 0) > 0;
  const inputDisabled = isTyping || !!dualResponse;

  const handleSend = (text) => {
    if (!text.trim()) return;
    sendMessage(text);
  };

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", background: "var(--bg-base)" }}>

      {/* Show minimal welcome screen OR message thread */}
      {hasMessages || dualResponse ? (
        <ChatWindow messages={activeConv?.messages ?? []} isTyping={isTyping} dualResponse={dualResponse} />
      ) : (
        <WelcomeScreen onSelectPrompt={handleSend} disabled={inputDisabled} />
      )}

      {/* Floating minimal input bar — no top border line */}
      <ChatInput onSend={handleSend} disabled={inputDisabled} />

    </div>
  );
}

export default ChatPage;
