import { useState } from 'react';
import { BLOG_POSTS } from './data';
import BlogHeaderSection from './components/BlogHeaderSection/BlogHeaderSection';
import BlogGridSection from './components/BlogGridSection/BlogGridSection';
import BlogArticleModal from './components/BlogArticleModal/BlogArticleModal';

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activePost, setActivePost] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const filteredPosts =
    selectedCategory === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === selectedCategory);

  return (
    <div className="relative overflow-x-hidden bg-gradient-to-b from-[#F5F7FF] via-[#F8FAFF] to-[#FFFFFF] text-[#0A1322]">
      <BlogHeaderSection
        selectedCategory={selectedCategory}
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          setCurrentPage(1);
        }}
      />
      <BlogGridSection
        posts={filteredPosts}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        onReadPost={(post) => setActivePost(post)}
      />
      <BlogArticleModal
        post={activePost}
        onClose={() => setActivePost(null)}
      />
    </div>
  );
}
