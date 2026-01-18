import { useForm } from "react-hook-form";
import { useUpdateBlog } from "@/hooks/useBlogs";
import { Blog } from "@/types/blog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2 } from "lucide-react";
import { useEffect } from "react";
import { toast } from "@/hooks/use-toast";

interface FormData {
  title: string;
  description: string;
  content: string;
  coverImage: string;
  category: string;
}

interface EditBlogFormProps {
  blog: Blog;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const EditBlogForm = ({ blog, open, onOpenChange }: EditBlogFormProps) => {
  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm<FormData>();
  const mutation = useUpdateBlog();

  useEffect(() => {
    if (blog && open) {
      setValue("title", blog.title);
      setValue("description", blog.description);
      setValue("content", blog.content);
      setValue("coverImage", blog.coverImage || "");
      setValue("category", blog.category[0] || "TECH");
    }
  }, [blog, open, setValue]);

  const onSubmit = (data: FormData) => {
    if (!blog.id) return;

    const payload: Partial<Blog> = {
      title: data.title,
      description: data.description,
      content: data.content,
      coverImage: data.coverImage || blog.coverImage,
      category: [data.category],
      readTime: `${Math.ceil(data.content.split(' ').length / 200)} min read`,
    };

    mutation.mutate({ id: blog.id, payload }, {
      onSuccess: () => {
        toast({
          title: "Blog Updated!",
          description: "Your blog post has been updated successfully.",
        });
        onOpenChange(false);
      },
      onError: () => {
        toast({
          title: "Error",
          description: "Failed to update blog. Please try again.",
          variant: "destructive"
        });
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl">Edit Blog</DialogTitle>
          <DialogDescription>
            Update your blog post
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 mt-4">
          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="edit-title">Title *</Label>
            <Input
              id="edit-title"
              placeholder="Enter blog title"
              {...register("title", { required: "Title is required" })}
            />
            {errors.title && (
              <p className="text-sm text-destructive">{errors.title.message}</p>
            )}
          </div>

          {/* Category */}
          <div className="space-y-2">
            <Label htmlFor="edit-category">Category *</Label>
            <Select 
              defaultValue={blog.category[0]} 
              onValueChange={(value) => setValue("category", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="FINANCE">Finance</SelectItem>
                <SelectItem value="TECH">Technology</SelectItem>
                <SelectItem value="CAREER">Career</SelectItem>
                <SelectItem value="REGULATIONS">Regulations</SelectItem>
                <SelectItem value="SKILLS">Skills</SelectItem>
                <SelectItem value="TECHNOLOGY">Technology</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="edit-description">Short Description *</Label>
            <Input
              id="edit-description"
              placeholder="Brief summary of your blog"
              {...register("description", { required: "Description is required" })}
            />
            {errors.description && (
              <p className="text-sm text-destructive">{errors.description.message}</p>
            )}
          </div>

          {/* Cover Image URL */}
          <div className="space-y-2">
            <Label htmlFor="edit-coverImage">Cover Image URL</Label>
            <Input
              id="edit-coverImage"
              placeholder="https://example.com/image.jpg"
              {...register("coverImage")}
            />
          </div>

          {/* Content */}
          <div className="space-y-2">
            <Label htmlFor="edit-content">Content *</Label>
            <Textarea
              id="edit-content"
              placeholder="Write your blog content here."
              rows={12}
              {...register("content", { required: "Content is required" })}
            />
            {errors.content && (
              <p className="text-sm text-destructive">{errors.content.message}</p>
            )}
          </div>

          {/* Submit Button */}
          <div className="flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={mutation.isPending}>
              {mutation.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Updating...
                </>
              ) : (
                'Update Blog'
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EditBlogForm;
