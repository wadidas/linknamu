export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export type ProfileData = {
  name: string;
  bio: string;
  imageUrl: string;
  links: LinkItem[];
};

// TODO: 보여주기용 더미 값입니다. 실제 이름·소개·사진·링크로 바꿔 주세요.
// (링크 id는 클릭 수 집계 키이므로 서로 겹치지 않게 지정합니다.)
export const profile: ProfileData = {
  name: "하년틱",
  bio: "세계 최강 Agentic AI 개발자",
  imageUrl: "/profile.svg",
  links: [
    { id: "blog-1", title: "blog", url: "https://example.com/blog-1" },
    { id: "blog-2", title: "blog", url: "https://example.com/blog-2" },
  ],
};
