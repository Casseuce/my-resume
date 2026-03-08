export default function Intention() {
  const items = [
    { icon: "🟢", label: "求职状态", value: "积极求职中" },
    { icon: "📍", label: "意向城市", value: "长沙 / 深圳 / 远程" },
    { icon: "💼", label: "意向岗位", value: "AI内容创作 / 视觉设计师 / 创意策划" },
    { icon: "💰", label: "期望薪资", value: "面议" },
  ];

  return (
    <section id="intention" style={{ padding: "80px 24px", maxWidth: 900, margin: "0 auto" }}>
      <h2 className="section-title">求职意向</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "16px",
        }}
      >
        {items.map((item) => (
          <div
            key={item.label}
            className="card"
            style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "10px" }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontSize: "1.2rem" }}>{item.icon}</span>
              <span style={{ fontSize: "0.8rem", color: "#8b8b99" }}>{item.label}</span>
            </div>
            <p style={{ margin: 0, fontWeight: 600, fontSize: "0.95rem", color: "#e8e8ed" }}>
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
