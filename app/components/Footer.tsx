"use client";

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid #2a2a35",
        padding: "48px 24px",
        textAlign: "center",
      }}
    >
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <p style={{ margin: "0 0 8px", fontWeight: 700, fontSize: "1.2rem" }}>
          <span className="gradient-text">邓涛</span>
        </p>
        <p style={{ margin: "0 0 24px", color: "#8b8b99", fontSize: "0.88rem" }}>
          设计思维 × 文字功底 × AI运用
        </p>
        <div style={{ display: "flex", justifyContent: "center", gap: "24px", flexWrap: "wrap", marginBottom: "32px" }}>
          {[
            { label: "✉ dt@example.com", href: "mailto:dt@example.com" },
            { label: "💬 dengtao_wx", href: "#" },
            { label: "📞 138-xxxx-xxxx", href: "tel:138xxxxxxxx" },
          ].map((c) => (
            <a
              key={c.label}
              href={c.href}
              style={{ color: "#8b8b99", textDecoration: "none", fontSize: "0.88rem", transition: "color 0.2s" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#a78bfa")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#8b8b99")}
            >
              {c.label}
            </a>
          ))}
        </div>
        <p style={{ margin: 0, color: "#3a3a48", fontSize: "0.78rem" }}>
          © 2025 邓涛. 保留所有权利.
        </p>
      </div>
    </footer>
  );
}
