import Link from "next/link";

type Post = { id: number; title: string };

export default async function PostsPage() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts: Post[] = await res.json();

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-center text-gray-800">
          📌 Posts
        </h1>
        <ul className="space-y-4">
          {posts.slice(0, 10).map((p) => (
            <li
              key={p.id}
              className="p-4 border rounded-lg shadow-sm bg-white hover:shadow-md transition"
            >
              <Link
                href={`/posts/${p.id}`}
                className="text-lg font-medium text-blue-600 hover:text-blue-800"
              >
                {p.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
