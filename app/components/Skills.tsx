const skills = [
  { name: "即梦 AI", category: "AI工具", level: 92 },
  { name: "海螺 AI", category: "AI工具", level: 88 },
  { name: "可灵 AI", category: "AI工具", level: 90 },
  { name: "ComfyUI", category: "AI工具", level: 80 },
  { name: "Photoshop", category: "设计软件", level: 88 },
  { name: "Illustrator", category: "设计软件", level: 82 },
  { name: "Premiere Pro", category: "视频剪辑", level: 85 },
  { name: "After Effects", category: "视频剪辑", level: 75 },
  { name: "Notion", category: "效率工具", level: 90 },
];

const categoryColors: Record<string, string> = {
  "AI工具": "#a78bfa",
  "设计软件": "#34d399",
  "视频剪辑": "#f59e0b",
  "效率工具": "#60a5fa",
};

export default function Skills() {
  return (
    <section id="skills" style={{ padding: "80px 24px", maxWidth: 900, margin: "0 auto" }}>
      <h2 className="section-title">技能清单</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: "16px",
        }}
      >
        {skills.map((skill) => (
          <div key={skill.name} className="card" style={{ padding: "20px 24px" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "12px",
              }}
            >
              <div>
                <span style={{ fontWeight: 600, fontSize: "0.95rem", color: "#e8e8ed" }}>
                  {skill.name}
                </span>
                <span
                  style={{
                    marginLeft: "8px",
                    fontSize: "0.72rem",
                    color: categoryColors[skill.category] ?? "#8b8b99",
                    background: `${categoryColors[skill.category] ?? "#8b8b99"}18`,
                    padding: "2px 8px",
                    borderRadius: "999px",
                  }}
                >
                  {skill.category}
                </span>
              </div>
              <span style={{ fontSize: "0.82rem", color: "#8b8b99" }}>{skill.level}%</span>
            </div>
            <div className="skill-bar-bg">
              <div
                className="skill-bar-fill"
                style={{ width: `${skill.level}%`, transition: "width 1s ease" }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
