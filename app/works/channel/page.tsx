import Link from "next/link";

export default function ChannelPage() {
  const channels = [
    {
      title: "AI创作实验室",
      platform: "抖音 / B站",
      desc: "聚焦 AI 生成内容赛道，分享即梦、可灵等工具使用心得，积累垂类粉丝",
      stats: [{ label: "粉丝", value: "2.3K" }, { label: "作品", value: "48" }, { label: "获赞", value: "1.2W" }],
    },
    {
      title: "设计灵感周刊",
      platform: "微信公众号",
      desc: "每周精选设计趋势与工具推荐，风格简洁，读者定向增长",
      stats: [{ label: "订阅", value: "800+" }, { label: "期数", value: "36" }, { label: "均阅", value: "500+" }],
    },
    {
      title: "小红书创意日记",
      platform: "小红书",
      desc: "记录设计过程与 AI 工具探索，图文并茂，互动率高",
      stats: [{ label: "粉丝", value: "1.1K" }, { label: "笔记", value: "62" }, { label: "获赞", value: "3.8K" }],
    },
  ];

  return (
    <div style={{ minHeight: "100vh", padding: "100px 24px 80px", maxWidth: 900, margin: "0 auto" }}>
      <Link href="/" style={{ color: "#f59e0b", textDecoration: "none", fontSize: "0.9rem" }}>
        ← 返回首页
      </Link>
      <h1 style={{ margin: "24px 0 8px", fontSize: "2rem", fontWeight: 800 }}>频道运营</h1>
      <p style={{ color: "#8b8b99", marginBottom: "40px" }}>内容策划 · 账号运营 · 垂类创意内容矩阵</p>
      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        {channels.map((ch) => (
          <div key={ch.title} className="card" style={{ padding: "32px 36px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "12px", marginBottom: "16px" }}>
              <div>
                <h3 style={{ margin: "0 0 4px", fontSize: "1.1rem", fontWeight: 700, color: "#e8e8ed" }}>{ch.title}</h3>
                <span style={{ fontSize: "0.82rem", color: "#f59e0b", background: "rgba(245,158,11,0.1)", padding: "3px 10px", borderRadius: "999px", border: "1px solid rgba(245,158,11,0.2)" }}>{ch.platform}</span>
              </div>
            </div>
            <p style={{ margin: "0 0 24px", color: "#8b8b99", fontSize: "0.9rem", lineHeight: 1.7 }}>{ch.desc}</p>
            <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
              {ch.stats.map(s => (
                <div key={s.label} style={{ textAlign: "center" }}>
                  <div style={{ fontSize: "1.3rem", fontWeight: 700, color: "#e8e8ed" }}>{s.value}</div>
                  <div style={{ fontSize: "0.78rem", color: "#8b8b99", marginTop: "2px" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
