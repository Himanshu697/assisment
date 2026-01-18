import { useDeleteBlog } from "@/hooks/useBlogs";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Loader2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface DeleteBlogDialogProps {
  blogId: number;
  blogTitle: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onDeleted: () => void;
}

const DeleteBlogDialog = ({ 
  blogId, 
  blogTitle, 
  open, 
  onOpenChange, 
  onDeleted 
}: DeleteBlogDialogProps) => {
  const mutation = useDeleteBlog();

  const handleDelete = () => {
    mutation.mutate(blogId, {
      onSuccess: () => {
        toast({
          title: "Blog Deleted",
          description: "The blog post has been deleted successfully.",
        });
        onOpenChange(false);
        onDeleted();
      },
      onError: () => {
        toast({
          title: "Error",
          description: "Failed to delete blog. Please try again.",
          variant: "destructive"
        });
      }
    });
  };

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete the blog post
            <span className="font-semibold text-foreground"> "{blogTitle}"</span>.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={mutation.isPending}>Cancel</AlertDialogCancel>
          <Button
            variant="destructive"
            onClick={handleDelete}
            disabled={mutation.isPending}
          >
            {mutation.isPending ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Deleting...
              </>
            ) : (
              'Delete'
            )}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DeleteBlogDialog;
