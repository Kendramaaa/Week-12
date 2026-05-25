import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { postsAPI } from '../services/api';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import DefaultAvatar from '../components/DefaultAvatar';

const PostDetail = () => {

  const { id } = useParams();

  const [post, setPost] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState('');

  useEffect(() => {
    fetchPost();
  }, [id]);

  const fetchPost = async () => {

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
          article: "React is a JavaScript library for building user interfaces. It is maintained by Meta and a community of individual developers and companies. React can be used as a base in the development of single-page, mobile, or server-rendered applications with frameworks like Next.js.",
          date: "2024-05-20"
        },
        {
          id: 2,
          title: "Understanding Tailwind CSS",
          author: "Guest User",
          article: "Tailwind CSS is a utility-first CSS framework for rapidly building custom user interfaces. Unlike other CSS frameworks like Bootstrap or Foundation, it doesn't come with predefined components. Instead, it provides low-level utility classes that let you build completely custom designs without ever leaving your HTML.",
          date: "2024-05-21"
        }
      ];

      const foundPost = dummyPosts.find(p => p.id === parseInt(id));

      if (foundPost) {
        setPost(foundPost);
        setError('');
      } else {
        setError('Post tidak ditemukan.');
      }

    } catch (err) {
      setError('Gagal memuat post.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        {error}
      </div>
    );
  }

  return (

    <div className="min-h-screen bg-gray-100 flex flex-col">

      <Navbar />

      <main className="flex-1">

        <div className="py-8 px-4 mx-auto max-w-screen-lg">

          <Link
            to="/posts"
            className="text-blue-600"
          >
            ← Back to Posts
          </Link>

          <article className="bg-white rounded-lg shadow-md p-6 mt-4">

            <div className="flex items-center space-x-3 mb-4">

              <DefaultAvatar />

              <span>{post.author}</span>

            </div>

            <h1 className="text-3xl font-bold mb-4">
              {post.title}
            </h1>

            <div className="text-gray-700 leading-relaxed">
              {post.article}
            </div>

          </article>

        </div>

      </main>

      <Footer />

    </div>
  );
};

export default PostDetail;