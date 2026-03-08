import Link from "next/link";

export default function GraphicPage() {
  const projects = [
    { title: "品牌视觉系统设计", desc: "为新印科技设计完整品牌 VI，包含 Logo、色彩系统、字体规范", tags: ["VI设计", "Illustrator"] },
    { title: "产品包装设计", desc: "消费品包装系列设计，符合印刷规范，具备货架视觉竞争力", tags: ["包装设计", "Photoshop"] },
    { title: "营销海报系列", desc: "活动推广、节日营销海报，风格统一，传播效果佳", tags: ["海报", "Illustrator"] },
    { title: "社交媒体视觉", desc: "微信公众号、小红书等平台视觉物料配套设计", tags: ["新媒体设计", "Photoshop"] },
  ];

  return (
    <div style={{ minHeight: "100vh", padding: "100px 24px 80px", maxWidth: 900, margin: "0 auto" }}>
      <Link href="/" style={{ color: "#a78bfa", textDecoration: "none", fontSize: "0.9rem" }}>
        ← 返回首页
      </Link>
      <h1 style={{ margin: "24px 0 8px", fontSize: "2rem", fontWeight: 800 }}>平面设计</h1>
      <p style={{ color: "#8b8b99", marginBottom: "40px" }}>品牌视觉 · 海报 · 包装，专业设计软件出品</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "20px" }}>
        {projects.map((p) => (
          <div key={p.title} className="card" style={{ padding: "28px" }}>
            <div style={{ width: "100%", height: 140, borderRadius: 10, background: "linear-gradient(135deg, rgba(167,139,250,0.15), rgba(192,132,252,0.08))", marginBottom: 20, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2.5rem" }}>🎨</div>
            <h3 style={{ margin: "0 0 8px", fontSize: "1rem", fontWeight: 700, color: "#e8e8ed" }}>{p.title}</h3>
            <p style={{ margin: "0 0 16px", color: "#8b8b99", fontSize: "0.85rem", lineHeight: 1.7 }}>{p.desc}</p>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {p.tags.map(t => <span key={t} className="tag">{t}</span>)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
