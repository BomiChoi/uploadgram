"use client";

import { useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { Id } from "../../../convex/_generated/dataModel";
import Image from "next/image";

type Post = {
  _id: Id<"posts">;
  _creationTime: number;
  content: string;
  author: string;
  storageId?: Id<"_storage">;
};

function PostImage({ storageId }: { storageId: Id<"_storage"> }) {
  const url = useQuery(api.posts.getImageUrl, { storageId });
  if (!url) return null;
  return (
    <div className="w-full aspect-square overflow-hidden bg-gray-100">
      <Image
        src={url}
        alt="post image"
        width={600}
        height={600}
        className="w-full h-full object-cover"
      />
    </div>
  );
}

function timeAgo(ms: number): string {
  const diff = Date.now() - ms;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "방금 전";
  if (mins < 60) return `${mins}분 전`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}시간 전`;
  return `${Math.floor(hours / 24)}일 전`;
}

export default function PostCard({ post }: { post: Post }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden mb-4">
      {/* 헤더 */}
      <div className="flex items-center gap-3 px-4 py-3">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex-shrink-0" />
        <div>
          <p className="text-sm font-semibold text-gray-800">{post.author}</p>
          <p className="text-xs text-gray-400">{timeAgo(post._creationTime)}</p>
        </div>
      </div>

      {/* 이미지 */}
      {post.storageId && <PostImage storageId={post.storageId} />}

      {/* 내용 */}
      {post.content && (
        <div className="px-4 py-3">
          <p className="text-sm text-gray-700 whitespace-pre-wrap">{post.content}</p>
        </div>
      )}
    </div>
  );
}
