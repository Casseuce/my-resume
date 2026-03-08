export default function Education() {
  return (
    <section id="education" style={{ padding: "80px 24px", maxWidth: 900, margin: "0 auto" }}>
      <h2 className="section-title">教育背景</h2>
      <div className="card" style={{ padding: "32px 36px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "12px" }}>
          <div>
            <h3 style={{ margin: "0 0 6px", fontSize: "1.15rem", fontWeight: 700, color: "#e8e8ed" }}>
              长沙理工大学
            </h3>
            <p style={{ margin: "0 0 12px", color: "#a78bfa", fontWeight: 500 }}>
              计算机应用技术
            </p>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              <span className="tag">全日制专科</span>
              <span className="tag">在读</span>
            </div>
          </div>
          <div
            style={{
              padding: "8px 18px",
              borderRadius: "999px",
              background: "rgba(124,106,245,0.1)",
              border: "1px solid rgba(124,106,245,0.2)",
              color: "#a78bfa",
              fontSize: "0.88rem",
              whiteSpace: "nowrap",
            }}
          >
            2025.09 — 在读
          </div>
        </div>
      </div>
    </section>
  );
}
