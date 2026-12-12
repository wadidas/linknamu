"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";

type LinkListProps = {
  links: { id: string; title: string; url: string }[];
};

export default function LinkList({ links }: LinkListProps) {
  // 불러오기 전이거나 실패하면 null이며, 이때는 클릭 수를 표시하지 않습니다.
  const [counts, setCounts] = useState<Record<string, number> | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/clicks", { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then(setCounts)
      .catch(() => {});
    return () => controller.abort();
  }, []);

  function handleClick(id: string) {
    setCounts((prev) => prev && { ...prev, [id]: (prev[id] ?? 0) + 1 });
  }

  return (
    <ul className="mt-7 flex w-full max-w-[244px] flex-col gap-10">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            {...link}
            count={counts ? (counts[link.id] ?? 0) : null}
            onClick={() => handleClick(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}
