"use client";

import { useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import PostCard from "./PostCard";

export default function Feed() {
  const posts = useQuery(api.posts.list);

  if (posts === undefined) {
    return (
      <div className="flex justify-center py-10">
        <div className="w-6 h-6 border-2 border-pink-400 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400">
        <p className="text-4xl mb-3">📷</p>
        <p className="text-sm">아직 게시물이 없어요. 첫 번째로 올려보세요!</p>
      </div>
    );
  }

  return (
    <div>
      {posts.map((post) => (
        <PostCard key={post._id} post={post} />
      ))}
    </div>
  );
}
