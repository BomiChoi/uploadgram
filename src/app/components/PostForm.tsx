"use client";

import { useState, useRef } from "react";
import { useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";
import Image from "next/image";

function getOrCreateAuthor(): string {
  const key = "uploadgram_author";
  const stored = localStorage.getItem(key);
  if (stored) return stored;
  const id = Math.floor(1000 + Math.random() * 9000);
  const name = `익명#${id}`;
  localStorage.setItem(key, name);
  return name;
}

export default function PostForm() {
  const [content, setContent] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const generateUploadUrl = useMutation(api.posts.generateUploadUrl);
  const create = useMutation(api.posts.create);

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() && !imageFile) return;
    setLoading(true);
    try {
      const author = getOrCreateAuthor();
      let storageId = undefined;

      if (imageFile) {
        const uploadUrl = await generateUploadUrl();
        const res = await fetch(uploadUrl, {
          method: "POST",
          headers: { "Content-Type": imageFile.type },
          body: imageFile,
        });
        const { storageId: sid } = await res.json();
        storageId = sid;
      }

      await create({ content: content.trim(), author, storageId });
      setContent("");
      setImageFile(null);
      setPreview(null);
      if (fileRef.current) fileRef.current.value = "";
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-gray-200 rounded-xl p-4 mb-6 shadow-sm"
    >
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex-shrink-0" />
        <div className="flex-1">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="지금 무슨 생각을 하고 있나요?"
            rows={3}
            className="w-full resize-none border-none outline-none text-sm text-gray-700 placeholder-gray-400"
          />
          {preview && (
            <div className="mt-2 relative w-full max-h-64 overflow-hidden rounded-lg">
              <Image
                src={preview}
                alt="preview"
                width={600}
                height={400}
                className="w-full object-cover rounded-lg"
              />
              <button
                type="button"
                onClick={() => { setImageFile(null); setPreview(null); if (fileRef.current) fileRef.current.value = ""; }}
                className="absolute top-2 right-2 bg-black/50 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs"
              >
                ✕
              </button>
            </div>
          )}
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-3">
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="text-sm text-gray-500 hover:text-pink-500 transition-colors flex items-center gap-1"
        >
          📷 사진 추가
        </button>
        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleImage} />
        <button
          type="submit"
          disabled={loading || (!content.trim() && !imageFile)}
          className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm px-5 py-1.5 rounded-full disabled:opacity-40 hover:opacity-90 transition-opacity"
        >
          {loading ? "올리는 중..." : "올리기"}
        </button>
      </div>
    </form>
  );
}
