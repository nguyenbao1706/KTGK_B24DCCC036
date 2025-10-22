import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import CreatePost from "./pages/CreatePost";
import { Routes, Route } from "react-router-dom";
import { Post } from "./types/Post";
import { samplePosts } from "./data/samplePosts";

const STORAGE_KEY = "blog_posts_v1";

const App: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    setPosts(saved ? JSON.parse(saved) : samplePosts);
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  }, [posts]);

  const addPost = (p: Post) => setPosts([...posts, p]);
  const deletePost = (id: string) =>
    setPosts(posts.filter((p) => p.id !== id));

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home posts={posts} onDelete={deletePost} />} />
        <Route path="/create" element={<CreatePost onAdd={addPost} />} />
      </Routes>
    </div>
  );
};

export default App;
