import { useForm } from "react-hook-form";
import { useCreateBlog } from "@/hooks/useBlogs";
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
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "@/hooks/use-toast";

interface FormData {
  title: string;
  description: string;
  content: string;
  coverImage: string;
  category: string;
}

const CreateBlogForm = () => {
  const [open, setOpen] = useState(false);
  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm<FormData>();
  const mutation = useCreateBlog();

  const onSubmit = (data: FormData) => {
    const blogPayload: Blog = {
      title: data.title,
      description: data.description,
      content: data.content,
      coverImage: data.coverImage || 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      category: [data.category || 'TECH'],
      readTime: `${Math.ceil(data.content.split(' ').length / 200)} min read`,
      author: {
        name: "Guest Author",
        role: "Contributor"
      }
    };

    mutation.mutate(blogPayload, {
      onSuccess: () => {
        toast({
          title: "Blog Created!",
          description: "Your blog post has been published successfully.",
        });
        reset();
        setOpen(false);
      },
      onError: () => {
        toast({
          title: "Error",
          description: "Failed to create blog. Please try again.",
          variant: "destructive"
        });
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Create Blog
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl">Create New Blog</DialogTitle>
          <DialogDescription>
            Share your knowledge with the CA Monk community
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 mt-4">
          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="title">Title *</Label>
            <Input
              id="title"
              placeholder="Enter blog title"
              {...register("title", { required: "Title is required" })}
            />
            {errors.title && (
              <p className="text-sm text-destructive">{errors.title.message}</p>
            )}
          </div>

          {/* Category */}
          <div className="space-y-2">
            <Label htmlFor="category">Category *</Label>
            <Select onValueChange={(value) => setValue("category", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="FINANCE">Finance</SelectItem>
                <SelectItem value="TECH">Technology</SelectItem>
                <SelectItem value="CAREER">Career</SelectItem>
                <SelectItem value="REGULATIONS">Regulations</SelectItem>
                <SelectItem value="SKILLS">Skills</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Short Description *</Label>
            <Input
              id="description"
              placeholder="Brief summary of your blog"
              {...register("description", { required: "Description is required" })}
            />
            {errors.description && (
              <p className="text-sm text-destructive">{errors.description.message}</p>
            )}
          </div>

          {/* Cover Image URL */}
          <div className="space-y-2">
            <Label htmlFor="coverImage">Cover Image URL</Label>
            <Input
              id="coverImage"
              placeholder="https://example.com/image.jpg"
              {...register("coverImage")}
            />
            <p className="text-xs text-muted-foreground">
              Leave empty for default image
            </p>
          </div>

          {/* Content */}
          <div className="space-y-2">
            <Label htmlFor="content">Content *</Label>
            <Textarea
              id="content"
              placeholder="Write your blog content here. Use ## for headings, > for quotes, and • for bullet points."
              rows={12}
              {...register("content", { required: "Content is required" })}
            />
            {errors.content && (
              <p className="text-sm text-destructive">{errors.content.message}</p>
            )}
          </div>

          {/* Submit Button */}
          <div className="flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={mutation.isPending}>
              {mutation.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Creating...
                </>
              ) : (
                'Publish Blog'
              )}
            </Button>
          </div>

          {mutation.isError && (
            <p className="text-sm text-destructive text-center">
              Error creating blog. Please try again.
            </p>
          )}
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CreateBlogForm;
