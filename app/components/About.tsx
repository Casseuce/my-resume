export default function About() {
  return (
    <section id="about" style={{ padding: "80px 24px", maxWidth: 900, margin: "0 auto" }}>
      <h2 className="section-title">自我简介</h2>
      <div
        className="card"
        style={{ padding: "36px 40px", display: "flex", gap: "32px", alignItems: "flex-start" }}
      >
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: "12px",
            background: "linear-gradient(135deg, #7c6af5, #c084fc)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "1.4rem",
            flexShrink: 0,
          }}
        >
          👋
        </div>
        <div>
          <p
            style={{
              color: "#c8c8d4",
              lineHeight: 2,
              fontSize: "1.02rem",
              margin: 0,
            }}
          >
            你好，我是邓涛，一名对<strong style={{ color: "#e8e8ed" }}>视觉创作</strong>和
            <strong style={{ color: "#e8e8ed" }}>AI工具应用</strong>充满热情的创意设计者。
            我拥有扎实的平面设计基础与影视后期能力，同时深度探索即梦、海螺、可灵等 AI
            生成工具，将传统设计思路与前沿技术结合，打造高效且富有创意的内容作品。
          </p>
          <p
            style={{
              color: "#c8c8d4",
              lineHeight: 2,
              fontSize: "1.02rem",
              margin: "16px 0 0",
            }}
          >
            我善于用<strong style={{ color: "#e8e8ed" }}>文字讲故事</strong>，相信好的设计来自对用户需求的深度理解。
            目前正在长沙理工大学攻读计算机应用技术，持续学习，期待加入一个重视创新与协作的团队。
          </p>
        </div>
      </div>
    </section>
  );
}
