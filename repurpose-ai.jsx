import { useState, useRef, useEffect } from "react";

const PLATFORMS = [
  {
    id: "twitter",
    name: "X / Twitter",
    icon: "𝕏",
    color: "#000000",
    accent: "#ffffff",
    hint: "Punchy thread • 280 chars/tweet • hook + value + CTA",
  },
  {
    id: "instagram",
    name: "Instagram",
    icon: "◈",
    color: "#E1306C",
    accent: "#fff",
    hint: "Caption + hashtags • storytelling • visual hook",
  },
  {
    id: "facebook",
    name: "Facebook",
    icon: "⬡",
    color: "#1877F2",
    accent: "#fff",
    hint: "Conversational post • longer form • community feel",
  },
  {
    id: "youtube",
    name: "YouTube",
    icon: "▶",
    color: "#FF0000",
    accent: "#fff",
    hint: "Video description + title ideas + tags",
  },
];

const PLANS = [
  {
    id: "free",
    name: "Starter",
    price: "$0",
    period: "",
    credits: "3 repurposes/mo",
    features: ["3 repurposes/month", "2 platforms per run", "Basic output"],
    cta: "Start Free",
    highlight: false,
  },
  {
    id: "pro",
    name: "Pro",
    price: "$12",
    period: "/mo",
    credits: "Unlimited",
    features: ["Unlimited repurposes", "All 4 platforms", "Priority AI", "Copy to clipboard"],
    cta: "Go Pro",
    highlight: true,
  },
  {
    id: "credits",
    name: "Credits",
    price: "$5",
    period: "/pack",
    credits: "20 credits",
    features: ["20 repurposes", "All platforms", "Never expires"],
    cta: "Buy Credits",
    highlight: false,
  },
  {
    id: "lifetime",
    name: "Lifetime",
    price: "$79",
    period: " once",
    credits: "Forever",
    features: ["Unlimited forever", "All platforms", "All future features", "Founder badge"],
    cta: "Own It Forever",
    highlight: false,
  },
];

function PlatformBadge({ platform, selected, onToggle }) {
  return (
    <button
      onClick={() => onToggle(platform.id)}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "8px",
        padding: "10px 18px",
        borderRadius: "999px",
        border: selected ? `2px solid ${platform.color === "#000000" ? "#fff" : platform.color}` : "2px solid #2a2a2a",
        background: selected ? (platform.color === "#000000" ? "#1a1a1a" : platform.color + "22") : "#0f0f0f",
        color: selected ? (platform.color === "#000000" ? "#fff" : platform.color) : "#555",
        cursor: "pointer",
        fontFamily: "'DM Mono', monospace",
        fontSize: "13px",
        fontWeight: "600",
        transition: "all 0.2s ease",
        letterSpacing: "0.02em",
      }}
    >
      <span style={{ fontSize: "16px" }}>{platform.icon}</span>
      {platform.name}
    </button>
  );
}

function OutputCard({ platform, content, loading }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      style={{
        background: "#0f0f0f",
        border: `1px solid ${platform.color === "#000000" ? "#2a2a2a" : platform.color + "44"}`,
        borderRadius: "16px",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        animation: "fadeUp 0.4s ease forwards",
      }}
    >
      <div
        style={{
          padding: "14px 20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: "1px solid #1a1a1a",
          background: platform.color === "#000000" ? "#141414" : platform.color + "11",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span style={{ fontSize: "18px" }}>{platform.icon}</span>
          <span
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "12px",
              fontWeight: "700",
              color: platform.color === "#000000" ? "#fff" : platform.color,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            {platform.name}
          </span>
        </div>
        {!loading && content && (
          <button
            onClick={handleCopy}
            style={{
              background: copied ? "#22c55e22" : "#1a1a1a",
              border: copied ? "1px solid #22c55e" : "1px solid #2a2a2a",
              color: copied ? "#22c55e" : "#666",
              padding: "5px 12px",
              borderRadius: "6px",
              cursor: "pointer",
              fontFamily: "'DM Mono', monospace",
              fontSize: "11px",
              transition: "all 0.2s",
            }}
          >
            {copied ? "✓ copied" : "copy"}
          </button>
        )}
      </div>
      <div style={{ padding: "20px", flex: 1 }}>
        {loading ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {[100, 80, 90, 60].map((w, i) => (
              <div
                key={i}
                style={{
                  height: "14px",
                  width: `${w}%`,
                  background: "linear-gradient(90deg, #1a1a1a 25%, #2a2a2a 50%, #1a1a1a 75%)",
                  backgroundSize: "200% 100%",
                  borderRadius: "4px",
                  animation: "shimmer 1.5s infinite",
                  animationDelay: `${i * 0.1}s`,
                }}
              />
            ))}
          </div>
        ) : (
          <p
            style={{
              color: "#ccc",
              fontFamily: "'Lora', serif",
              fontSize: "14px",
              lineHeight: "1.8",
              margin: 0,
              whiteSpace: "pre-wrap",
            }}
          >
            {content}
          </p>
        )}
      </div>
    </div>
  );
}

function PricingCard({ plan }) {
  return (
    <div
      style={{
        background: plan.highlight ? "#fff" : "#0f0f0f",
        border: plan.highlight ? "none" : "1px solid #1e1e1e",
        borderRadius: "20px",
        padding: "28px 24px",
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        position: "relative",
        transform: plan.highlight ? "scale(1.04)" : "scale(1)",
        transition: "transform 0.2s",
      }}
    >
      {plan.highlight && (
        <div
          style={{
            position: "absolute",
            top: "-12px",
            left: "50%",
            transform: "translateX(-50%)",
            background: "#f59e0b",
            color: "#000",
            fontFamily: "'DM Mono', monospace",
            fontSize: "10px",
            fontWeight: "800",
            letterSpacing: "0.1em",
            padding: "4px 14px",
            borderRadius: "999px",
            textTransform: "uppercase",
          }}
        >
          Most Popular
        </div>
      )}
      <div>
        <p
          style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: "11px",
            fontWeight: "700",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: plan.highlight ? "#888" : "#444",
            margin: "0 0 6px 0",
          }}
        >
          {plan.name}
        </p>
        <div style={{ display: "flex", alignItems: "baseline", gap: "2px" }}>
          <span
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "40px",
              fontWeight: "700",
              color: plan.highlight ? "#000" : "#fff",
              lineHeight: 1,
            }}
          >
            {plan.price}
          </span>
          <span style={{ color: plan.highlight ? "#888" : "#444", fontSize: "13px", fontFamily: "'DM Mono', monospace" }}>
            {plan.period}
          </span>
        </div>
        <p style={{ color: plan.highlight ? "#555" : "#444", fontSize: "12px", fontFamily: "'DM Mono', monospace", margin: "4px 0 0 0" }}>
          {plan.credits}
        </p>
      </div>
      <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "8px" }}>
        {plan.features.map((f, i) => (
          <li
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontSize: "13px",
              fontFamily: "'DM Mono', monospace",
              color: plan.highlight ? "#333" : "#555",
            }}
          >
            <span style={{ color: plan.highlight ? "#000" : "#f59e0b", fontWeight: "700" }}>✓</span>
            {f}
          </li>
        ))}
      </ul>
      <button
        style={{
          marginTop: "auto",
          padding: "12px",
          borderRadius: "10px",
          border: "none",
          background: plan.highlight ? "#000" : "#1a1a1a",
          color: plan.highlight ? "#fff" : "#aaa",
          fontFamily: "'DM Mono', monospace",
          fontSize: "13px",
          fontWeight: "700",
          letterSpacing: "0.05em",
          cursor: "pointer",
          transition: "opacity 0.2s",
        }}
        onMouseEnter={e => (e.target.style.opacity = "0.8")}
        onMouseLeave={e => (e.target.style.opacity = "1")}
      >
        {plan.cta}
      </button>
    </div>
  );
}

export default function RepurposeAI() {
  const [tab, setTab] = useState("app"); // app | pricing
  const [inputText, setInputText] = useState("");
  const [selectedPlatforms, setSelectedPlatforms] = useState(["twitter", "instagram"]);
  const [outputs, setOutputs] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const outputRef = useRef(null);

  const togglePlatform = (id) => {
    setSelectedPlatforms((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const handleRepurpose = async () => {
    if (!inputText.trim() || selectedPlatforms.length === 0) return;
    setLoading(true);
    setError("");
    setOutputs({});

    const platformDetails = PLATFORMS.filter((p) => selectedPlatforms.includes(p.id));

    const prompt = `You are a world-class social media content strategist. Repurpose the following long-form content into platform-optimized posts for each platform listed below.

CONTENT TO REPURPOSE:
"""
${inputText}
"""

PLATFORMS NEEDED:
${platformDetails.map((p) => `- ${p.name}: ${p.hint}`).join("\n")}

Return ONLY a valid JSON object with platform IDs as keys and the post content as string values. No markdown, no explanation, just JSON.
Example format: {"twitter": "...", "instagram": "...", "facebook": "...", "youtube": "..."}

Make each post feel native to the platform. Be creative, punchy, and authentic.`;

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{ role: "user", content: prompt }],
        }),
      });

      const data = await response.json();
      const text = data.content?.map((c) => c.text || "").join("") || "";
      const clean = text.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);
      setOutputs(parsed);

      setTimeout(() => outputRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
    } catch (e) {
      setError("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const hasOutput = Object.keys(outputs).length > 0 || loading;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#080808",
        color: "#fff",
        fontFamily: "'DM Mono', monospace",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Playfair+Display:wght@700;900&family=Lora:ital,wght@0,400;1,400&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #080808; }
        ::-webkit-scrollbar-thumb { background: #2a2a2a; border-radius: 4px; }
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        textarea:focus { outline: none; }
        textarea { resize: none; }
      `}</style>

      {/* Header */}
      <div
        style={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid #1a1a1a",
          background: "rgba(8,8,8,0.9)",
        }}
      >
        <div
          style={{
            maxWidth: "900px",
            margin: "0 auto",
            padding: "0 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: "64px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div
              style={{
                width: "32px",
                height: "32px",
                background: "linear-gradient(135deg, #f59e0b, #ef4444)",
                borderRadius: "8px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "16px",
              }}
            >
              ⟳
            </div>
            <span
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "20px",
                fontWeight: "700",
                letterSpacing: "-0.02em",
              }}
            >
              RepurposeAI
            </span>
          </div>

          <div style={{ display: "flex", gap: "4px" }}>
            {["app", "pricing"].map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                style={{
                  background: tab === t ? "#1a1a1a" : "transparent",
                  border: tab === t ? "1px solid #2a2a2a" : "1px solid transparent",
                  color: tab === t ? "#fff" : "#555",
                  padding: "7px 16px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontFamily: "'DM Mono', monospace",
                  fontSize: "12px",
                  fontWeight: "500",
                  letterSpacing: "0.05em",
                  textTransform: "capitalize",
                  transition: "all 0.2s",
                }}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>

      {tab === "app" ? (
        <div style={{ maxWidth: "900px", margin: "0 auto", padding: "48px 24px" }}>
          {/* Hero */}
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <p
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: "11px",
                fontWeight: "700",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#f59e0b",
                marginBottom: "16px",
              }}
            >
              One piece of content → everywhere
            </p>
            <h1
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(36px, 6vw, 64px)",
                fontWeight: "900",
                lineHeight: "1.1",
                margin: "0 0 20px 0",
                letterSpacing: "-0.03em",
              }}
            >
              Stop rewriting.
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg, #f59e0b, #ef4444)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Start repurposing.
              </span>
            </h1>
            <p style={{ color: "#555", fontSize: "15px", fontFamily: "'Lora', serif", fontStyle: "italic" }}>
              Paste any long-form content. Get platform-ready posts instantly.
            </p>
          </div>

          {/* Platform selector */}
          <div style={{ marginBottom: "24px" }}>
            <p style={{ fontSize: "11px", color: "#444", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "12px" }}>
              Select platforms
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              {PLATFORMS.map((p) => (
                <PlatformBadge
                  key={p.id}
                  platform={p}
                  selected={selectedPlatforms.includes(p.id)}
                  onToggle={togglePlatform}
                />
              ))}
            </div>
          </div>

          {/* Input */}
          <div
            style={{
              background: "#0c0c0c",
              border: "1px solid #1e1e1e",
              borderRadius: "16px",
              overflow: "hidden",
              marginBottom: "16px",
              transition: "border-color 0.2s",
            }}
            onFocus={() => {}}
          >
            <div
              style={{
                padding: "12px 20px",
                borderBottom: "1px solid #1a1a1a",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span style={{ fontSize: "11px", color: "#333", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                Your content
              </span>
              <span style={{ fontSize: "11px", color: "#2a2a2a" }}>{inputText.length} chars</span>
            </div>
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Paste your blog post, newsletter, essay, or any long-form content here..."
              rows={8}
              style={{
                width: "100%",
                background: "transparent",
                border: "none",
                color: "#ccc",
                fontFamily: "'Lora', serif",
                fontSize: "15px",
                lineHeight: "1.8",
                padding: "20px",
              }}
            />
          </div>

          {error && (
            <p style={{ color: "#ef4444", fontSize: "12px", fontFamily: "'DM Mono', monospace", marginBottom: "12px" }}>
              {error}
            </p>
          )}

          {/* CTA */}
          <button
            onClick={handleRepurpose}
            disabled={loading || !inputText.trim() || selectedPlatforms.length === 0}
            style={{
              width: "100%",
              padding: "18px",
              background:
                loading || !inputText.trim() || selectedPlatforms.length === 0
                  ? "#111"
                  : "linear-gradient(135deg, #f59e0b, #ef4444)",
              border: "none",
              borderRadius: "12px",
              color: loading || !inputText.trim() || selectedPlatforms.length === 0 ? "#333" : "#000",
              fontFamily: "'DM Mono', monospace",
              fontSize: "14px",
              fontWeight: "700",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              cursor: loading || !inputText.trim() || selectedPlatforms.length === 0 ? "not-allowed" : "pointer",
              transition: "all 0.2s",
              animation: loading ? "pulse 1.5s infinite" : "none",
            }}
          >
            {loading ? "Repurposing..." : `⟳ Repurpose for ${selectedPlatforms.length} platform${selectedPlatforms.length !== 1 ? "s" : ""}`}
          </button>

          {/* Outputs */}
          {hasOutput && (
            <div ref={outputRef} style={{ marginTop: "48px" }}>
              <p
                style={{
                  fontSize: "11px",
                  color: "#444",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  marginBottom: "20px",
                }}
              >
                Your repurposed content
              </p>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(380px, 1fr))",
                  gap: "16px",
                }}
              >
                {PLATFORMS.filter((p) => selectedPlatforms.includes(p.id)).map((platform) => (
                  <OutputCard
                    key={platform.id}
                    platform={platform}
                    content={outputs[platform.id] || ""}
                    loading={loading || !outputs[platform.id]}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div style={{ maxWidth: "900px", margin: "0 auto", padding: "48px 24px" }}>
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <p
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: "11px",
                fontWeight: "700",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#f59e0b",
                marginBottom: "16px",
              }}
            >
              Simple pricing
            </p>
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(28px, 5vw, 48px)",
                fontWeight: "900",
                margin: 0,
                letterSpacing: "-0.03em",
              }}
            >
              Pay how you want.
            </h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
              gap: "16px",
              alignItems: "center",
            }}
          >
            {PLANS.map((plan) => (
              <PricingCard key={plan.id} plan={plan} />
            ))}
          </div>
          <p
            style={{
              textAlign: "center",
              marginTop: "32px",
              color: "#333",
              fontSize: "12px",
              fontFamily: "'DM Mono', monospace",
            }}
          >
            All plans include copy-to-clipboard • Stripe-powered • Cancel anytime
          </p>
        </div>
      )}
    </div>
  );
}
