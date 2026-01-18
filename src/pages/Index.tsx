import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "@/components/blog/Header";
import BlogList from "@/components/blog/BlogList";
import BlogDetail from "@/components/blog/BlogDetail";
import CreateBlogForm from "@/components/blog/CreateBlogForm";
import Footer from "@/components/blog/Footer";
import { useBlogs } from "@/hooks/useBlogs";

const Index = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: blogs } = useBlogs();
  const [selectedBlogId, setSelectedBlogId] = useState<number | undefined>(
    id ? Number(id) : undefined
  );
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);

  // Auto-select first blog if none selected
  useEffect(() => {
    if (!selectedBlogId && blogs && blogs.length > 0 && blogs[0].id) {
      setSelectedBlogId(blogs[0].id);
    }
  }, [blogs, selectedBlogId]);

  // Update URL when blog is selected
  useEffect(() => {
    if (id) {
      setSelectedBlogId(Number(id));
    }
  }, [id]);

  const handleSelectBlog = (blogId: number) => {
    setSelectedBlogId(blogId);
    navigate(`/blogs/${blogId}`);
  };

  const handleCategoryFilter = (category: string | null) => {
    setCategoryFilter(category);
  };

  const handleBlogDeleted = () => {
    // Reset selected blog after deletion
    setSelectedBlogId(undefined);
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header onCategoryFilter={handleCategoryFilter} />
      
      {/* Hero Section */}
      <section className="py-12 text-center border-b border-border bg-card">
        <div className="container mx-auto px-4">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            CA Monk Blog
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto mb-6">
            Stay updated with the latest trends in finance, accounting, and career growth
          </p>
          <CreateBlogForm />
        </div>
      </section>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Panel - Blog List */}
          <aside className="lg:col-span-4 xl:col-span-3">
            <div className="lg:sticky lg:top-24">
              <BlogList 
                selectedBlogId={selectedBlogId} 
                onSelectBlog={handleSelectBlog}
                externalCategoryFilter={categoryFilter}
              />
            </div>
          </aside>

          {/* Right Panel - Blog Detail */}
          <section className="lg:col-span-8 xl:col-span-9">
            <BlogDetail 
              blogId={selectedBlogId} 
              onBlogDeleted={handleBlogDeleted}
            />
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
