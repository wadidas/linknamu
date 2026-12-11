"use client";

type LinkCardProps = {
  id: string;
  title: string;
  url: string;
};

// 클릭 수는 화면에 보여주지 않고 기록만 합니다. (GET /api/clicks로 조회)
function recordClick(id: string) {
  const body = JSON.stringify({ id });
  // 새 탭으로 이동해도 요청이 끊기지 않도록 sendBeacon을 우선 사용합니다.
  const sent =
    typeof navigator.sendBeacon === "function" &&
    navigator.sendBeacon("/api/clicks", new Blob([body], { type: "application/json" }));
  if (!sent) {
    fetch("/api/clicks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
    }).catch(() => {});
  }
}

export default function LinkCard({ id, title, url }: LinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => recordClick(id)}
      className="flex h-[61px] w-full items-center justify-center rounded-2xl border-2 border-zinc-900 px-4 text-center font-medium transition hover:bg-zinc-900/5 active:scale-[0.98] dark:border-zinc-100 dark:hover:bg-zinc-100/10"
    >
      {title}
    </a>
  );
}
