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
  name: "한개발",
  bio: "AI Agent 개발자 | 요즘 AI 개발에 관심 많아요",
  // placehold.co는 기본이 SVG라 PNG로 받고, 128px 원형에 맞춰 레티나용 2배(256)로 요청합니다.
  imageUrl: "https://placehold.co/256x256/orange/white/png",
  links: [
    { id: "blog-1", title: "코고데의 블로그", url: "https://blog.naver.com/cogode" },
    { id: "blog-2", title: "밥알통의 블로그", url: "https://blog.naver.com/babalddong" },
  ],
};
