"use client";
import { useEffect, useRef } from "react";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    setTimeout(() => {
      el.style.transition = "opacity 0.8s ease, transform 0.8s ease";
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }, 100);
  }, []);

  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "80px 24px 60px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: "absolute",
          top: "30%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "600px",
          height: "600px",
          background: "radial-gradient(circle, rgba(124,106,245,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div ref={ref}>
        {/* Avatar placeholder */}
        <div
          className="animate-float"
          style={{
            width: 100,
            height: 100,
            borderRadius: "50%",
            background: "linear-gradient(135deg, #7c6af5, #c084fc)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "2.5rem",
            fontWeight: 700,
            color: "#fff",
            margin: "0 auto 32px",
            boxShadow: "0 0 40px rgba(124,106,245,0.3)",
          }}
        >
          邓
        </div>

        <h1
          style={{
            fontSize: "clamp(3rem, 8vw, 5rem)",
            fontWeight: 800,
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
            marginBottom: "16px",
          }}
        >
          <span className="gradient-text">邓涛</span>
        </h1>

        <p
          style={{
            fontSize: "clamp(1rem, 3vw, 1.35rem)",
            color: "#8b8b99",
            letterSpacing: "0.05em",
            marginBottom: "48px",
            fontWeight: 400,
          }}
        >
          设计思维 <span style={{ color: "#7c6af5" }}>×</span> 文字功底{" "}
          <span style={{ color: "#7c6af5" }}>×</span> AI运用
        </p>

        {/* Contact row */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "12px",
            justifyContent: "center",
          }}
        >
          {[
            { icon: "✉", label: "dt@example.com", href: "mailto:dt@example.com" },
            { icon: "💬", label: "微信: dengtao_wx", href: "#" },
            { icon: "📞", label: "138-xxxx-xxxx", href: "tel:138xxxxxxxx" },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "10px 20px",
                borderRadius: "999px",
                background: "rgba(42,42,53,0.6)",
                border: "1px solid #2a2a35",
                color: "#e8e8ed",
                textDecoration: "none",
                fontSize: "0.9rem",
                transition: "border-color 0.2s, background 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.borderColor = "#7c6af5";
                (e.currentTarget as HTMLAnchorElement).style.background = "rgba(124,106,245,0.1)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.borderColor = "#2a2a35";
                (e.currentTarget as HTMLAnchorElement).style.background = "rgba(42,42,53,0.6)";
              }}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </a>
          ))}
        </div>

        {/* Scroll hint */}
        <div
          style={{
            marginTop: "72px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "8px",
            color: "#8b8b99",
            fontSize: "0.78rem",
            letterSpacing: "0.1em",
          }}
        >
          <span>向下滚动</span>
          <div
            style={{
              width: 1,
              height: 40,
              background: "linear-gradient(to bottom, #7c6af5, transparent)",
            }}
          />
        </div>
      </div>
    </section>
  );
}
