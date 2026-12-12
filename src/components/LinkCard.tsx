type LinkCardProps = {
  title: string;
  url: string;
  count: number;
  onClick: () => void;
};

export default function LinkCard({ title, url, count, onClick }: LinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      // 양옆 칸의 너비를 같게 두어 제목은 가운데, 클릭 수는 오른쪽에 놓습니다.
      className="grid h-[61px] w-full grid-cols-[1fr_auto_1fr] items-center gap-1 rounded-2xl border-2 border-zinc-900 px-3 text-center font-medium transition hover:bg-zinc-900/5 active:scale-[0.98] dark:border-zinc-100 dark:hover:bg-zinc-100/10"
    >
      <span className="col-start-2">{title}</span>
      <span className="justify-self-end whitespace-nowrap text-xs font-normal tabular-nums text-zinc-500 dark:text-zinc-400">
        {count}회
      </span>
    </a>
  );
}
