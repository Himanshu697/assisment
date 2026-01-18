import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Copy, Linkedin, MessageCircle } from "lucide-react";
import { toast } from "@/components/ui/use-toast";

interface ShareBlogDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  blogTitle: string;
}

const ShareBlogDialog = ({
  open,
  onOpenChange,
  blogTitle,
}: ShareBlogDialogProps) => {
  const url = window.location.href;

  const copyLink = async () => {
    await navigator.clipboard.writeText(url);
    toast({
      title: "Link copied",
      description: "Blog link copied to clipboard",
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Share this article</DialogTitle>
        </DialogHeader>

        <div className="flex flex-col gap-3">
          <Button variant="outline" onClick={copyLink}>
            <Copy className="w-4 h-4 mr-2" />
            Copy Link
          </Button>

          <Button
            variant="outline"
            onClick={() =>
              window.open(
                `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                  url
                )}`,
                "_blank"
              )
            }
          >
            <Linkedin className="w-4 h-4 mr-2" />
            Share on LinkedIn
          </Button>

          <Button
            variant="outline"
            onClick={() =>
              window.open(
                `https://wa.me/?text=${encodeURIComponent(
                  blogTitle + " - " + url
                )}`,
                "_blank"
              )
            }
          >
            <MessageCircle className="w-4 h-4 mr-2" />
            Share on WhatsApp
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ShareBlogDialog;
