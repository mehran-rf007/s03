import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-20 text-center">
      <h1 className="text-4xl font-bold mb-4">
        استودیوی عکس ژورنالی محصول 🎨
      </h1>
      <p className="text-lg text-neutral-600 mb-8">
        عکس محصولت را آپلود کن، مدل انتخاب کن، و در چند ثانیه یک عکس استودیویی حرفه‌ای بگیر.
      </p>
      <Link
        href="/studio"
        className="inline-block rounded-xl bg-neutral-900 px-8 py-3 text-white font-medium hover:bg-neutral-700"
      >
        شروع ساخت عکس
      </Link>
    </main>
  );
}
