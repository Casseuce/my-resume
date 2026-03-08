import Link from "next/link";

export default function VideoPage() {
  const projects = [
    { title: "AI分镜概念视觉", desc: "使用即梦、可灵生成动态分镜，结合 ComfyUI 工作流批量输出", tags: ["AI分镜", "即梦", "可灵"] },
    { title: "品牌宣传片后期", desc: "Premiere Pro 剪辑，After Effects 动效制作，完整后期流程", tags: ["Pr", "Ae", "后期"] },
    { title: "短视频系列制作", desc: "抖音/B站竖屏短视频，从脚本到成片全流程制作", tags: ["短视频", "Pr"] },
    { title: "动态海报制作", desc: "Ae 制作品牌动态视觉，用于数字媒体投放场景", tags: ["Ae", "动效"] },
  ];

  return (
    <div style={{ minHeight: "100vh", padding: "100px 24px 80px", maxWidth: 900, margin: "0 auto" }}>
      <Link href="/" style={{ color: "#34d399", textDecoration: "none", fontSize: "0.9rem" }}>
        ← 返回首页
      </Link>
      <h1 style={{ margin: "24px 0 8px", fontSize: "2rem", fontWeight: 800 }}>视频剪辑</h1>
      <p style={{ color: "#8b8b99", marginBottom: "40px" }}>AI分镜 · 短视频 · 动效，Pr + Ae 全流程后期</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "20px" }}>
        {projects.map((p) => (
          <div key={p.title} className="card" style={{ padding: "28px" }}>
            <div style={{ width: "100%", height: 140, borderRadius: 10, background: "linear-gradient(135deg, rgba(52,211,153,0.12), rgba(16,185,129,0.06))", marginBottom: 20, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2.5rem" }}>🎬</div>
            <h3 style={{ margin: "0 0 8px", fontSize: "1rem", fontWeight: 700, color: "#e8e8ed" }}>{p.title}</h3>
            <p style={{ margin: "0 0 16px", color: "#8b8b99", fontSize: "0.85rem", lineHeight: 1.7 }}>{p.desc}</p>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {p.tags.map(t => <span key={t} className="tag" style={{ color: "#34d399", background: "rgba(52,211,153,0.1)", borderColor: "rgba(52,211,153,0.2)" }}>{t}</span>)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
