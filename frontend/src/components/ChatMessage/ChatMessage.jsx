import { useState } from "react";
import { useAuthStore } from "../../store/authStore";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

/* ─── Icons ─────────────────────────────────────────────── */
const CarIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 17H3a2 2 0 0 1-2-2v-3l3-3L6 7h12l2 3 3 3v2a2 2 0 0 1-2 2h-2"/>
    <circle cx="7.5" cy="17.5" r="2.5"/><circle cx="16.5" cy="17.5" r="2.5"/>
  </svg>
);

const CopyIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
  </svg>
);

/* ─── Format timestamp ───────────────────────────────────── */
function formatTime(iso) {
  if (!iso) return "";
  return new Date(iso).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

/* ─── ChatMessage ────────────────────────────────────────── */
function ChatMessage({ message }) {
  const { user } = useAuthStore();
  const [copied, setCopied] = useState(false);
  const isUser = message.role === "user";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content || "");
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API may be unavailable in non-secure contexts
    }
  };

  const initials = user?.name
    ? user.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "U";

  return (
    <div style={{
      display: "flex",
      flexDirection: isUser ? "row-reverse" : "row",
      gap: "10px",
      alignItems: "flex-start",
      animation: "fadeIn 0.25s ease both",
      padding: "0 4px",
    }}>
      {/* Avatar */}
      <div style={{
        width: "30px",
        height: "30px",
        borderRadius: "50%",
        background: isUser ? "linear-gradient(135deg, var(--accent), var(--accent-hover))" : "var(--accent)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        color: "white",
        fontSize: "10px",
        fontWeight: 700,
        boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
        marginTop: "2px",
      }}>
        {isUser ? initials : <CarIcon />}
      </div>

      <div style={{
        display: "flex",
        flexDirection: "column",
        alignItems: isUser ? "flex-end" : "flex-start",
        maxWidth: "85%",
      }}>
        {/* Header */}
        <span style={{ fontSize: "11px", fontWeight: 600, color: "var(--text-muted)", marginBottom: "4px", padding: "0 4px" }}>
          {isUser ? "You" : "Car Specialist"}
        </span>

        {/* Message Bubble */}
        <div style={{
          background: isUser ? "var(--btn-dark-bg)" : "var(--bg-card)",
          color: isUser ? "var(--btn-dark-text)" : "var(--text-primary)",
          padding: "12px 16px",
          borderRadius: isUser ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
          fontSize: "13.5px",
          lineHeight: 1.6,
          boxShadow: "var(--shadow-sm)",
          border: isUser ? "none" : "1px solid var(--border-subtle)",
          position: "relative",
        }}>
          {isUser ? (
            <p style={{ margin: 0, whiteSpace: "pre-wrap", wordBreak: "break-word" }}>{message.content}</p>
          ) : (
            <div className="markdown-body" style={{ color: "inherit", fontSize: "inherit", lineHeight: "inherit", wordBreak: "break-word" }}>
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{message.content}</ReactMarkdown>
            </div>
          )}
        </div>

        {/* Timestamp & actions */}
        {(message.timestamp || !isUser) && (
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "4px", padding: "0 4px" }}>
            {message.timestamp && (
              <span style={{ fontSize: "10px", color: "var(--text-muted)" }}>
                {formatTime(message.timestamp)}
              </span>
            )}
            {!isUser && (
              <button
                type="button"
                onClick={handleCopy}
                title="Copy response"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "4px",
                  background: "transparent",
                  border: "none",
                  padding: "2px 6px",
                  borderRadius: "6px",
                  fontSize: "10.5px",
                  color: copied ? "var(--accent)" : "var(--text-muted)",
                  cursor: "pointer",
                  fontFamily: "inherit",
                  transition: "color 0.15s ease, background 0.15s ease",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "var(--bg-surface)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
              >
                <CopyIcon />
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default ChatMessage;
