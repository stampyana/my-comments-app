"use client";

import { useComments } from "@/store/comments";
import { useEffect, use } from "react";
import Link from "next/link";

type Props = { params: Promise<{ id: string }> };

export default function PostCommentsPage({ params }: Props) {
  const { id } = use(params);
  const postId = Number(id);

  const { items, loading, error, fetchByPostId } = useComments();

  useEffect(() => {
    fetchByPostId(postId);
  }, [postId, fetchByPostId]);

  if (loading) return <p className="p-6 text-center">⏳ กำลังโหลด...</p>;
  if (error) return <p className="p-6 text-center text-red-500">❌ ผิดพลาด: {error}</p>;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-3xl mx-auto">
        <Link
          href="/posts"
          className="inline-block mb-6 text-blue-600 hover:underline"
        >
          ← Back to Posts
        </Link>
        <h1 className="text-2xl font-bold mb-6 text-gray-800">
          💬 Comments for Post {postId}
        </h1>
        <ul className="space-y-6">
          {items.map((c) => (
            <li
              key={c.id}
              className="p-4 border rounded-lg shadow-sm bg-white hover:shadow-md transition"
            >
              <h3 className="font-semibold text-lg text-gray-800">
                {c.name}{" "}
                <span className="text-sm text-gray-500">({c.email})</span>
              </h3>
              <p className="mt-2 text-gray-700">{c.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
