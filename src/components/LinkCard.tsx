"use client";

type LinkCardProps = {
  id: string;
  title: string;
  url: string;
  /** null이면 클릭 수를 표시하지 않습니다. */
  count: number | null;
  onClick: () => void;
};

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

export default function LinkCard({ id, title, url, count, onClick }: LinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        recordClick(id);
        onClick();
      }}
      className="flex h-[61px] w-full flex-col items-center justify-center rounded-2xl border-2 border-zinc-900 px-4 text-center font-medium transition hover:bg-zinc-900/5 active:scale-[0.98] dark:border-zinc-100 dark:hover:bg-zinc-100/10"
    >
      {title}
      {count !== null && (
        <span className="text-xs font-normal text-zinc-500 dark:text-zinc-400">
          클릭 {count.toLocaleString("ko-KR")}회
        </span>
      )}
    </a>
  );
}
