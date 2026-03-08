"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

const navItems = [
  { label: "简介", href: "#about" },
  { label: "求职意向", href: "#intention" },
  { label: "教育背景", href: "#education" },
  { label: "工作经历", href: "#experience" },
  { label: "技能", href: "#skills" },
  { label: "作品", href: "#works" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: "0 24px",
        height: "60px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        transition: "background 0.3s, border-color 0.3s",
        background: scrolled ? "rgba(13,13,15,0.85)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid #2a2a35" : "1px solid transparent",
      }}
    >
      <span style={{ fontWeight: 700, fontSize: "1.1rem", color: "#e8e8ed" }}>
        邓<span style={{ color: "#7c6af5" }}>涛</span>
      </span>
      <div style={{ display: "flex", gap: "24px" }}>
        {navItems.map((item) => (
          <a key={item.href} href={item.href} className="nav-link">
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
