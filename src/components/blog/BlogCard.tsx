import { Blog } from "@/types/blog";
import { formatDistanceToNow } from "date-fns";
import { TrendingUp, Briefcase, Scale, Lightbulb, Monitor } from "lucide-react";

interface BlogCardProps {
  blog: Blog;
  isActive?: boolean;
  onClick?: () => void;
}

const getCategoryIcon = (category: string) => {
  switch (category.toUpperCase()) {
    case "FINANCE":
    case "TECH":
      return <TrendingUp className="w-3 h-3" />;
    case "CAREER":
      return <Briefcase className="w-3 h-3" />;
    case "REGULATIONS":
      return <Scale className="w-3 h-3" />;
    case "SKILLS":
      return <Lightbulb className="w-3 h-3" />;
    case "TECHNOLOGY":
      return <Monitor className="w-3 h-3" />;
    default:
      return <TrendingUp className="w-3 h-3" />;
  }
};

const BlogCard = ({ blog, isActive, onClick }: BlogCardProps) => {
  const timeAgo = blog.date
    ? formatDistanceToNow(new Date(blog.date), { addSuffix: true })
    : "";

  return (
    <div
      onClick={onClick}
      className={`
        p-4 bg-card rounded-lg cursor-pointer transition-all duration-200
        border-l-4 hover:bg-blog-card-hover
        ${
          isActive
            ? "border-l-primary bg-blog-card-hover shadow-sm"
            : "border-l-transparent"
        }
      `}
    >
      {/* ✅ Cover Image */}
      <div className="mb-3 overflow-hidden rounded-md">
        <img
          src={blog.coverImage || "/placeholder.svg"}
          alt={blog.title}
          className="w-full h-40 object-cover"
        />
      </div>

      {/* Category & Time */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5 text-primary">
          {getCategoryIcon(blog.category[0])}
          <span className="text-xs font-medium uppercase">
            {blog.category[0]}
          </span>
        </div>
        <span className="text-xs text-muted-foreground">{timeAgo}</span>
      </div>

      {/* Title */}
      <h3 className="font-semibold text-foreground mb-2 line-clamp-2">
        {blog.title}
      </h3>

      {/* Description */}
      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
        {blog.description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {blog.category.slice(0, 2).map((cat, index) => (
          <span key={index} className="category-badge">
            {cat === "FINANCE"
              ? "Featured"
              : cat === "CAREER"
              ? "Study Tips"
              : cat === "REGULATIONS"
              ? "Taxation"
              : cat === "SKILLS"
              ? "Development"
              : cat === "TECHNOLOGY"
              ? "Tech"
              : cat}
          </span>
        ))}
      </div>
    </div>
  );
};

export default BlogCard;
