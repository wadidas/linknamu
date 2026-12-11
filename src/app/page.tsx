import LinkCard from "@/components/LinkCard";
import Profile from "@/components/Profile";
import ThemeToggle from "@/components/ThemeToggle";
import { profile } from "@/data/profile";

// wireframe.png 구성: 가운데 정렬된 원형 사진 → 이름 → 한 줄 소개 → 세로로 쌓인 링크 카드
export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 py-16">
      {/* 와이어프레임에 없는 요소라 레이아웃 밖 오른쪽 위에 띄워 둡니다. */}
      <div className="fixed right-4 top-4">
        <ThemeToggle />
      </div>

      <Profile name={profile.name} bio={profile.bio} imageUrl={profile.imageUrl} />

      <ul className="mt-7 flex w-full max-w-[244px] flex-col gap-10">
        {profile.links.map((link) => (
          <li key={link.id}>
            <LinkCard {...link} />
          </li>
        ))}
      </ul>
    </main>
  );
}
