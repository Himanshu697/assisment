import { useBlog } from "@/hooks/useBlogs";
import { format } from "date-fns";
import {
  Share2,
  ThumbsUp,
  MessageSquare,
  AlertCircle,
  RefreshCw,
  Edit2,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import EditBlogForm from "./EditBlogForm";
import DeleteBlogDialog from "./DeleteBlogDialog";
import ShareBlogDialog from "./ShareBlogDialog";
import { useState } from "react";

interface BlogDetailProps {
  blogId?: number;
  onBlogDeleted?: () => void;
}

/* -------------------- Skeleton -------------------- */
const BlogDetailSkeleton = () => (
  <div className="bg-card rounded-lg overflow-hidden">
    <Skeleton className="w-full aspect-[16/9]" />
    <div className="p-6 space-y-4">
      <Skeleton className="h-4 w-32" />
      <Skeleton className="h-10 w-3/4" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-2/3" />
    </div>
  </div>
);

/* -------------------- Component -------------------- */
const BlogDetail = ({ blogId, onBlogDeleted }: BlogDetailProps) => {
  const { data: blog, isLoading, isError, refetch } = useBlog(blogId);

  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);

  if (!blogId) {
    return (
      <div className="bg-card rounded-lg p-12 text-center">
        <h3 className="font-serif text-2xl mb-2">Select an Article</h3>
        <p className="text-sm text-muted-foreground">
          Choose an article from the list to read
        </p>
      </div>
    );
  }

  if (isLoading) return <BlogDetailSkeleton />;

  if (isError || !blog) {
    return (
      <div className="bg-card rounded-lg p-12 text-center">
        <AlertCircle className="w-12 h-12 text-destructive mx-auto mb-3" />
        <h3 className="font-semibold mb-2">Error Loading Article</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Could not fetch this article.
        </p>
        <Button variant="outline" size="sm" onClick={() => refetch()}>
          <RefreshCw className="w-4 h-4 mr-2" />
          Retry
        </Button>
      </div>
    );
  }

  const formattedDate = blog.date
    ? format(new Date(blog.date), "MMM dd, yyyy")
    : "";

  /* -------------------- Content Parser -------------------- */
  const renderContent = (content: string) =>
    content
      .split("\n")
      .filter((line) => line.trim())
      .map((line, index) => {
        if (line.startsWith("## ")) {
          return (
            <h2
              key={index}
              className="font-serif text-xl font-semibold mt-8 mb-4"
            >
              {line.replace("## ", "")}
            </h2>
          );
        }

        if (line.startsWith("> ")) {
          return (
            <blockquote key={index} className="blog-quote my-6">
              {line.replace("> ", "")}
            </blockquote>
          );
        }

        return (
          <p key={index} className="text-muted-foreground mb-4 leading-relaxed">
            {line}
          </p>
        );
      });

  const handleDeleted = () => {
    onBlogDeleted?.();
  };

  return (
    <>
      <article className="bg-card rounded-lg shadow-sm overflow-hidden">
        {/* ================= COVER IMAGE ================= */}
        <div
          onClick={() => setZoomOpen(true)}
          className="relative aspect-[16/9] bg-muted overflow-hidden cursor-zoom-in"
        >
          {/* Blurred background */}
          <img
            src={blog.coverImage || "/placeholder.svg"}
            aria-hidden
            className="absolute inset-0 w-full h-full object-cover blur-2xl scale-110"
          />

          {/* Main image */}
          <div className="relative z-10 flex items-center justify-center w-full h-full">
            <img
              src={blog.coverImage || "/placeholder.svg"}
              alt={blog.title}
              className="max-w-full max-h-full object-contain rounded-md shadow-lg"
              loading="lazy"
            />
          </div>
        </div>

        <div className="p-6 md:p-8">
          {/* Category + Actions */}
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm font-medium text-primary uppercase">
              {blog.category[0]}
            </span>

            <div className="flex gap-2">
              <Button variant="ghost" size="icon" onClick={() => setEditOpen(true)}>
                <Edit2 className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setDeleteOpen(true)}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Title */}
          <h1 className="font-serif text-3xl md:text-4xl font-bold mb-6">
            {blog.title}
          </h1>

          {/* Meta */}
          <div className="grid grid-cols-3 gap-4 p-4 bg-muted rounded-lg mb-8">
            <div className="text-center">
              <div className="text-xs uppercase text-muted-foreground">
                Category
              </div>
              <div className="text-sm font-medium">
                {blog.category.join(" & ")}
              </div>
            </div>

            <div className="text-center border-x border-border">
              <div className="text-xs uppercase text-muted-foreground">
                Read Time
              </div>
              <div className="text-sm font-medium">
                {blog.readTime || "5 mins"}
              </div>
            </div>

            <div className="text-center">
              <div className="text-xs uppercase text-muted-foreground">Date</div>
              <div className="text-sm font-medium">{formattedDate}</div>
            </div>
          </div>

          {/* Share */}
          <Button size="sm" className="mb-6" onClick={() => setShareOpen(true)}>
            <Share2 className="w-4 h-4 mr-2" />
            Share Article
          </Button>

          {/* Content */}
          <div className="prose prose-slate max-w-none">
            {renderContent(blog.content)}
          </div>

          {/* Author */}
          {blog.author && (
            <div className="flex justify-between items-center mt-8 pt-6 border-t">
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarImage src={blog.author.avatar} />
                  <AvatarFallback>
                    {blog.author.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="text-sm font-medium">
                    {blog.author.name}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {blog.author.role}
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="ghost" size="icon">
                  <ThumbsUp className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon">
                  <MessageSquare className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </article>

      {/* ================= IMAGE ZOOM MODAL ================= */}
      {zoomOpen && (
        <div
          onClick={() => setZoomOpen(false)}
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center cursor-zoom-out"
        >
          <img
            src={blog.coverImage || "/placeholder.svg"}
            alt={blog.title}
            className="max-w-[90%] max-h-[90%] object-contain"
          />
        </div>
      )}

      {/* ================= SHARE DIALOG ================= */}
      <ShareBlogDialog
        open={shareOpen}
        onOpenChange={setShareOpen}
        blogTitle={blog.title}
      />

      {/* ================= EDIT / DELETE ================= */}
      <EditBlogForm blog={blog} open={editOpen} onOpenChange={setEditOpen} />

      <DeleteBlogDialog
        blogId={blog.id!}
        blogTitle={blog.title}
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        onDeleted={handleDeleted}
      />
    </>
  );
};

export default BlogDetail;
