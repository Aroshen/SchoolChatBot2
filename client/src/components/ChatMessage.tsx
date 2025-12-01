import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { GraduationCap, User } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChatMessageProps {
  content: string;
  isBot: boolean;
  timestamp: Date;
}

export default function ChatMessage({ content, isBot, timestamp }: ChatMessageProps) {
  return (
    <div
      className={cn(
        "flex gap-3 max-w-[85%] md:max-w-[70%]",
        isBot ? "self-start" : "self-end flex-row-reverse"
      )}
      data-testid={`chat-message-${isBot ? "bot" : "user"}`}
    >
      <Avatar className={cn("flex-shrink-0", isBot ? "h-8 w-8" : "h-7 w-7")}>
        <AvatarFallback className={cn(
          isBot ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"
        )}>
          {isBot ? <GraduationCap className="h-4 w-4" /> : <User className="h-4 w-4" />}
        </AvatarFallback>
      </Avatar>
      <div className="flex flex-col gap-1">
        <div
          className={cn(
            "rounded-2xl px-4 py-3 text-[15px]",
            isBot
              ? "bg-card text-card-foreground border border-card-border"
              : "bg-primary text-primary-foreground"
          )}
        >
          {content}
        </div>
        <span className="text-xs text-muted-foreground px-1">
          {timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        </span>
      </div>
    </div>
  );
}
