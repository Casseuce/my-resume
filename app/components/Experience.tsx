const experiences = [
  {
    company: "新印科技",
    role: "平面设计实习生",
    period: "2024.06 — 2024.12",
    desc: [
      "负责公司品牌视觉物料设计，包括海报、Banner、产品包装等",
      "参与多个品牌项目的视觉提案，独立完成从草稿到成稿的全流程",
      "使用 Photoshop / Illustrator 进行日常设计输出，交付效率高",
    ],
    tags: ["Photoshop", "Illustrator", "品牌设计"],
  },
  {
    company: "灵漫艺创",
    role: "AI分镜制作",
    period: "2025.01 — 2025.06",
    desc: [
      "运用即梦、海螺、可灵等 AI 工具生成动态分镜与概念视觉",
      "结合 ComfyUI 进行工作流搭建，实现批量高效出图",
      "协助导演团队完成短视频 & 动画项目的前期视觉开发",
    ],
    tags: ["即梦", "海螺", "可灵", "ComfyUI", "AI分镜"],
  },
];

export default function Experience() {
  return (
    <section id="experience" style={{ padding: "80px 24px", maxWidth: 900, margin: "0 auto" }}>
      <h2 className="section-title">工作经历</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        {experiences.map((exp) => (
          <div key={exp.company} className="card" style={{ padding: "32px 36px" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                flexWrap: "wrap",
                gap: "12px",
                marginBottom: "20px",
              }}
            >
              <div>
                <h3 style={{ margin: "0 0 4px", fontSize: "1.1rem", fontWeight: 700, color: "#e8e8ed" }}>
                  {exp.company}
                </h3>
                <p style={{ margin: 0, color: "#a78bfa", fontSize: "0.92rem", fontWeight: 500 }}>
                  {exp.role}
                </p>
              </div>
              <span
                style={{
                  padding: "6px 14px",
                  borderRadius: "999px",
                  background: "rgba(42,42,53,0.8)",
                  border: "1px solid #2a2a35",
                  color: "#8b8b99",
                  fontSize: "0.82rem",
                  whiteSpace: "nowrap",
                }}
              >
                {exp.period}
              </span>
            </div>

            <ul style={{ margin: "0 0 20px", paddingLeft: "18px", listStyle: "none" }}>
              {exp.desc.map((d, i) => (
                <li
                  key={i}
                  style={{
                    color: "#c8c8d4",
                    fontSize: "0.93rem",
                    lineHeight: 1.8,
                    paddingLeft: "12px",
                    position: "relative",
                    marginBottom: "4px",
                  }}
                >
                  <span
                    style={{
                      position: "absolute",
                      left: 0,
                      top: "12px",
                      width: 5,
                      height: 5,
                      borderRadius: "50%",
                      background: "#7c6af5",
                    }}
                  />
                  {d}
                </li>
              ))}
            </ul>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {exp.tags.map((tag) => (
                <span key={tag} className="tag">{tag}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
