"use client";
import Link from "next/link";

const works = [
  {
    id: "graphic",
    title: "平面设计",
    emoji: "🎨",
    desc: "品牌视觉、海报设计、包装设计，运用专业设计软件完成高质量视觉输出",
    count: "12+ 项目",
    color: "#a78bfa",
    href: "/works/graphic",
  },
  {
    id: "video",
    title: "视频剪辑",
    emoji: "🎬",
    desc: "短视频制作、动效设计、AI 分镜视觉开发，Pr + Ae 全流程后期",
    count: "8+ 作品",
    color: "#34d399",
    href: "/works/video",
  },
  {
    id: "channel",
    title: "频道运营",
    emoji: "📡",
    desc: "内容策划、账号运营、数据分析，打造垂类创意内容矩阵",
    count: "3 个频道",
    color: "#f59e0b",
    href: "/works/channel",
  },
];

export default function Works() {
  return (
    <section id="works" style={{ padding: "80px 24px", maxWidth: 900, margin: "0 auto" }}>
      <h2 className="section-title">作品展示</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "20px",
        }}
      >
        {works.map((work) => (
          <Link
            key={work.id}
            href={work.href}
            style={{ textDecoration: "none" }}
          >
            <div
              className="card"
              style={{
                padding: "32px 28px",
                cursor: "pointer",
                height: "100%",
              }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: "14px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.6rem",
                  background: `${work.color}18`,
                  border: `1px solid ${work.color}30`,
                  marginBottom: "20px",
                }}
              >
                {work.emoji}
              </div>

              <h3 style={{ margin: "0 0 10px", fontSize: "1.1rem", fontWeight: 700, color: "#e8e8ed" }}>
                {work.title}
              </h3>
              <p style={{ margin: "0 0 20px", color: "#8b8b99", fontSize: "0.88rem", lineHeight: 1.7 }}>
                {work.desc}
              </p>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span
                  style={{
                    fontSize: "0.78rem",
                    color: work.color,
                    background: `${work.color}15`,
                    padding: "4px 12px",
                    borderRadius: "999px",
                    border: `1px solid ${work.color}25`,
                  }}
                >
                  {work.count}
                </span>
                <span style={{ color: work.color, fontSize: "1.1rem" }}>→</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
