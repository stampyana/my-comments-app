import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center p-10 bg-white rounded-xl shadow-md">
        <h1 className="text-4xl font-bold mb-6 text-gray-800">Welcome 🎉</h1>
        <p className="text-gray-600 mb-6">Mini Assignment with Next.js</p>
        <Link
          href="/posts"
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-500 transition"
        >
          ไปที่ Posts
        </Link>
      </div>
    </div>
  );
}
