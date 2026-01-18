import { useBlogs } from "@/hooks/useBlogs";
import BlogCard from "./BlogCard";
import BlogCardSkeleton from "./BlogCardSkeleton";
import SearchFilter from "./SearchFilter";
import Pagination from "./Pagination";
import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useMemo } from "react";

interface BlogListProps {
  selectedBlogId?: number;
  onSelectBlog: (id: number) => void;
  externalCategoryFilter?: string | null;
}

const BLOGS_PER_PAGE = 5;

const BlogList = ({ selectedBlogId, onSelectBlog, externalCategoryFilter }: BlogListProps) => {
  const { data: blogs, isLoading, isError, refetch } = useBlogs();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Use external filter if provided, otherwise use local filter
  const activeCategory = externalCategoryFilter !== undefined ? externalCategoryFilter : selectedCategory;

  // Filter blogs based on search and category
  const filteredBlogs = useMemo(() => {
    if (!blogs) return [];
    
    return blogs.filter(blog => {
      const matchesSearch = searchQuery === "" || 
        blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        blog.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = activeCategory === null || 
        blog.category.includes(activeCategory);
      
      return matchesSearch && matchesCategory;
    });
  }, [blogs, searchQuery, activeCategory]);

  // Pagination
  const totalPages = Math.ceil(filteredBlogs.length / BLOGS_PER_PAGE);
  const paginatedBlogs = useMemo(() => {
    const start = (currentPage - 1) * BLOGS_PER_PAGE;
    return filteredBlogs.slice(start, start + BLOGS_PER_PAGE);
  }, [filteredBlogs, currentPage]);

  // Reset page when filters change
  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  const handleCategoryChange = (category: string | null) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        <h2 className="font-semibold text-foreground mb-4">Latest Articles</h2>
        {[1, 2, 3, 4, 5].map((i) => (
          <BlogCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-6 bg-card rounded-lg text-center">
        <AlertCircle className="w-12 h-12 text-destructive mx-auto mb-3" />
        <h3 className="font-semibold text-foreground mb-2">Error Loading Blogs</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Could not fetch blogs. Please try again.
        </p>
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => refetch()}
        >
          <RefreshCw className="w-4 h-4 mr-2" />
          Retry
        </Button>
      </div>
    );
  }

  return (
    <div>
      <h2 className="font-semibold text-foreground mb-4">Latest Articles</h2>
      
      {/* Search and Filter - only show if external filter not provided */}
      {externalCategoryFilter === undefined && (
        <SearchFilter
          searchQuery={searchQuery}
          onSearchChange={handleSearchChange}
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
        />
      )}

      {/* Search only if external filter is provided */}
      {externalCategoryFilter !== undefined && (
        <div className="mb-4">
          <SearchFilter
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
            selectedCategory={null}
            onCategoryChange={() => {}}
          />
        </div>
      )}

      {/* Results count */}
      <p className="text-sm text-muted-foreground mb-4">
        {filteredBlogs.length} {filteredBlogs.length === 1 ? 'article' : 'articles'} found
      </p>

      {/* Blog Cards */}
      <div className="space-y-3">
        {paginatedBlogs.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <p>No blogs found matching your criteria.</p>
          </div>
        ) : (
          paginatedBlogs.map((blog) => (
            <BlogCard
              key={blog.id}
              blog={blog}
              isActive={selectedBlogId === blog.id}
              onClick={() => blog.id && onSelectBlog(blog.id)}
            />
          ))
        )}
      </div>

      {/* Pagination */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
};

export default BlogList;
