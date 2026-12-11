"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState<boolean | null>(null);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  function toggle() {
    const next = !isDark;
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
    setIsDark(next);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "밝은 화면으로 전환" : "어두운 화면으로 전환"}
      className="rounded-full border border-zinc-200 bg-white p-2 text-lg shadow-sm transition hover:scale-105 dark:border-zinc-800 dark:bg-zinc-900"
    >
      {/* 첫 렌더에서는 테마를 모르므로 아이콘을 숨겨 깜빡임을 막습니다. */}
      <span className={isDark === null ? "invisible" : ""}>{isDark ? "☀️" : "🌙"}</span>
    </button>
  );
}
