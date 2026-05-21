import { MessageCircle } from "lucide-react";
import { toast } from "sonner";
import { Button, type ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface WhatsAppShareButtonProps extends ButtonProps {
  message: string;
  label?: string;
}

export function WhatsAppShareButton({
  message,
  label = "Share via WhatsApp",
  className,
  ...props
}: WhatsAppShareButtonProps) {
  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      toast.success("Copied — paste into WhatsApp", {
        description: "Compliance footer included automatically.",
      });
    } catch {
      toast.error("Could not copy. Select the text manually.");
    }
  }

  return (
    <Button onClick={copy} variant="accent" className={cn(className)} {...props}>
      <MessageCircle className="h-4 w-4" /> {label}
    </Button>
  );
}
