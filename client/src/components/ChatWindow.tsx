import { useState, useRef, useEffect } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";
import WelcomeScreen from "./WelcomeScreen";

interface Message {
  id: string;
  content: string;
  isBot: boolean;
  timestamp: Date;
}

export default function ChatWindow() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (content: string) => {
    const userMessage: Message = {
      id: crypto.randomUUID(),
      content,
      isBot: false,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    // todo: remove mock functionality - replace with actual API call
    setTimeout(() => {
      const botMessage: Message = {
        id: crypto.randomUUID(),
        content: getMockResponse(content),
        isBot: true,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsLoading(false);
    }, 1000);
  };

  // todo: remove mock functionality
  const getMockResponse = (query: string): string => {
    const lowerQuery = query.toLowerCase();
    if (lowerQuery.includes("announcement")) {
      return "Here are the latest announcements:\n\n1. School Spirit Week starts next Monday! Dress themes will be announced daily.\n\n2. Parent-Teacher conferences are scheduled for November 15-17.\n\n3. The cafeteria menu has been updated for the winter season.";
    }
    if (lowerQuery.includes("event")) {
      return "Upcoming events this month:\n\n- Nov 8: Science Fair (Gymnasium, 9 AM - 3 PM)\n- Nov 12: Basketball Game vs. Lincoln High (4 PM)\n- Nov 15-17: Parent-Teacher Conferences\n- Nov 22: Early Dismissal (12 PM)\n- Nov 23-24: Thanksgiving Break";
    }
    if (lowerQuery.includes("assignment") || lowerQuery.includes("due")) {
      return "Assignments due this week:\n\n- Math: Chapter 5 Problems (Due: Wednesday)\n- English: Book Report Draft (Due: Thursday)\n- Science: Lab Report (Due: Friday)\n\nRemember to check your class portal for detailed instructions!";
    }
    if (lowerQuery.includes("policy") || lowerQuery.includes("attendance")) {
      return "Our attendance policy requires students to maintain at least 90% attendance. If you need to report an absence, please contact the front office by 8 AM. Doctor's notes are required for absences longer than 3 consecutive days.";
    }
    return "I can help you find information about school announcements, upcoming events, assignment deadlines, and school policies. What would you like to know?";
  };

  return (
    <div className="flex flex-col h-full">
      <ScrollArea className="flex-1" ref={scrollRef}>
        <div className="flex flex-col p-4 gap-4 min-h-full">
          {messages.length === 0 ? (
            <WelcomeScreen onSuggestionClick={handleSend} />
          ) : (
            messages.map((message) => (
              <ChatMessage
                key={message.id}
                content={message.content}
                isBot={message.isBot}
                timestamp={message.timestamp}
              />
            ))
          )}
          {isLoading && (
            <div className="self-start flex gap-3 max-w-[85%] md:max-w-[70%]" data-testid="chat-loading">
              <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                <div className="h-2 w-2 bg-primary rounded-full animate-pulse" />
              </div>
              <div className="bg-card border border-card-border rounded-2xl px-4 py-3">
                <div className="flex gap-1">
                  <div className="h-2 w-2 bg-muted-foreground/40 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                  <div className="h-2 w-2 bg-muted-foreground/40 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                  <div className="h-2 w-2 bg-muted-foreground/40 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>
      <ChatInput onSend={handleSend} disabled={isLoading} />
    </div>
  );
}
