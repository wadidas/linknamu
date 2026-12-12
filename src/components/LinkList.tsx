"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/data/profile";

type Counts = Record<string, number>;

// 조회와 클릭 응답의 도착 순서가 뒤바뀌어도 숫자가 줄어들지 않도록 큰 값을 남깁니다.
function mergeCounts(current: Counts, incoming: Counts): Counts {
  const merged = { ...current };
  for (const [id, count] of Object.entries(incoming)) {
    merged[id] = Math.max(merged[id] ?? 0, count);
  }
  return merged;
}

export default function LinkList({ links }: { links: LinkItem[] }) {
  const [counts, setCounts] = useState<Counts>({});

  // 모든 링크의 클릭 수를 한 번의 요청으로 가져옵니다.
  useEffect(() => {
    fetch("/api/clicks")
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(`HTTP ${res.status}`))))
      .then((data: Counts) => setCounts((current) => mergeCounts(current, data)))
      .catch((error) => console.error("클릭 수를 불러오지 못했습니다:", error));
  }, []);

  function recordClick(id: string) {
    // keepalive: 페이지를 벗어나도 요청이 끊기지 않습니다.
    fetch("/api/clicks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
      keepalive: true,
    })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(`HTTP ${res.status}`))))
      .then((data: { count: number }) =>
        setCounts((current) => mergeCounts(current, { [id]: data.count })),
      )
      .catch((error) => console.error("클릭 수를 저장하지 못했습니다:", error));
  }

  return (
    <ul className="mt-7 flex w-full max-w-[244px] flex-col gap-10">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            title={link.title}
            url={link.url}
            count={counts[link.id] ?? 0}
            onClick={() => recordClick(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}
