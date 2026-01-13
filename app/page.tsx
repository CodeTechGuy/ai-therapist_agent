import Image from "next/image";

export default function Home() {
  return (
  <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
    <div className="text-center">
      <h1 className="mb-6 text-4xl font-bold text-zinc-900 dark:text-zinc-100">
        Welcome to Next.js!
      </h1>
      <Image
        src="/next-logo.png"
        alt="Next.js Logo"
        width={200}
        height={200}
        priority
      />
    </div>
  </div>
  );
}
