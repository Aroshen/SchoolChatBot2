import ChatWindow from "../ChatWindow";
import { ThemeProvider } from "@/context/ThemeContext";

export default function ChatWindowExample() {
  return (
    <ThemeProvider>
      <div className="h-[600px] border rounded-lg overflow-hidden bg-background">
        <ChatWindow />
      </div>
    </ThemeProvider>
  );
}
