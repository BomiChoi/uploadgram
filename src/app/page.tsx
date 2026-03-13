import PostForm from "./components/PostForm";
import Feed from "./components/Feed";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* 헤더 */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-lg mx-auto px-4 py-3">
          <h1 className="text-xl font-bold bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
            올려그램
          </h1>
        </div>
      </header>

      {/* 피드 */}
      <div className="max-w-lg mx-auto px-4 py-6">
        <PostForm />
        <Feed />
      </div>
    </main>
  );
}
