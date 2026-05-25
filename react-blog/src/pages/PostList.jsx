import { useState, useEffect } from 'react';

import { postsAPI } from '../services/api';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PostCard from '../components/PostCard';

const PostList = () => {

  const [posts, setPosts] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState('');

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {

    try {

      setLoading(true);

      // Simulasi delay jaringan
      await new Promise(resolve => setTimeout(resolve, 500));

      // Data dummy untuk posts
      const dummyPosts = [
        {
          id: 1,
          title: "Introduction to React",
          author: "Admin User",
          article: "React is a JavaScript library for building user interfaces...",
          date: "2024-05-20"
        },
        {
          id: 2,
          title: "Understanding Tailwind CSS",
          author: "Guest User",
          article: "Tailwind CSS is a utility-first CSS framework for rapidly building custom user interfaces...",
          date: "2024-05-21"
        }
      ];

      setPosts(dummyPosts);
      setError('');

    } catch (err) {
      setError('Gagal memuat posts.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (

    <div className="min-h-screen bg-gray-100 flex flex-col">

      <Navbar />

      <main className="flex-1">

        <div className="py-8 px-4 mx-auto max-w-screen-xl">

          <div className="text-center mb-8">

            <h2 className="text-4xl font-bold text-gray-900">
              Our Blog
            </h2>

            <p className="text-gray-500 mt-2">
              Explore our articles.
            </p>

          </div>

          {loading ? (

            <div className="text-center py-20">
              Loading...
            </div>

          ) : error ? (

            <div className="text-center py-20 text-red-500">
              {error}
            </div>

          ) : posts.length === 0 ? (

            <div className="text-center py-20">
              Belum ada posts.
            </div>

          ) : (

            <div className="grid gap-8 lg:grid-cols-2">

              {posts.map((post) => (

                <PostCard
                  key={post.id}
                  post={post}
                />

              ))}

            </div>

          )}

        </div>

      </main>

      <Footer />

    </div>
  );
};

export default PostList;