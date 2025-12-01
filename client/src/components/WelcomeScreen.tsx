import { GraduationCap, Calendar, Megaphone, BookOpen, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface WelcomeScreenProps {
  onSuggestionClick: (suggestion: string) => void;
}

const suggestions = [
  {
    icon: Megaphone,
    text: "What are the latest school announcements?",
  },
  {
    icon: Calendar,
    text: "What events are coming up this month?",
  },
  {
    icon: BookOpen,
    text: "What assignments are due this week?",
  },
  {
    icon: HelpCircle,
    text: "What is the school's attendance policy?",
  },
];

export default function WelcomeScreen({ onSuggestionClick }: WelcomeScreenProps) {
  return (
    <div className="flex flex-col items-center justify-center h-full px-4 py-8">
      <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
        <GraduationCap className="h-8 w-8 text-primary" />
      </div>
      <h1 className="text-2xl font-semibold text-foreground mb-2" data-testid="text-welcome-title">
        Welcome to SchoolBot
      </h1>
      <p className="text-muted-foreground text-center max-w-md mb-8">
        Your AI assistant for school information. Ask me about announcements, events, assignments, or school policies.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full max-w-2xl">
        {suggestions.map((suggestion, index) => (
          <Button
            key={index}
            variant="outline"
            className="h-auto py-4 px-4 justify-start gap-3 text-left"
            onClick={() => onSuggestionClick(suggestion.text)}
            data-testid={`button-suggestion-${index}`}
          >
            <suggestion.icon className="h-5 w-5 flex-shrink-0 text-muted-foreground" />
            <span className="text-sm">{suggestion.text}</span>
          </Button>
        ))}
      </div>
    </div>
  );
}
