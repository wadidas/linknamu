import Image from "next/image";

type ProfileProps = {
  name: string;
  bio: string;
  imageUrl: string;
};

// wireframe.png 기준: 128px 원형 사진 → 20px 아래 이름 → 그 아래 한 줄 소개
export default function Profile({ name, bio, imageUrl }: ProfileProps) {
  return (
    <section className="flex flex-col items-center text-center">
      <Image
        src={imageUrl}
        alt={`${name} 프로필 사진`}
        width={128}
        height={128}
        priority
        unoptimized={imageUrl.endsWith(".svg")}
        className="h-32 w-32 rounded-full border-2 border-zinc-900 object-cover dark:border-zinc-100"
      />
      <h1 className="mt-5 text-[22px] font-semibold leading-7">{name}</h1>
      <p className="mt-3.5 text-[22px] leading-7">{bio}</p>
    </section>
  );
}
