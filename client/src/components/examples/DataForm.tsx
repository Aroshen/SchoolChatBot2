import DataForm from "../DataForm";
import { ThemeProvider } from "@/context/ThemeContext";
import { Toaster } from "@/components/ui/toaster";

export default function DataFormExample() {
  return (
    <ThemeProvider>
      <div className="p-6 bg-background">
        <DataForm type="announcement" />
      </div>
      <Toaster />
    </ThemeProvider>
  );
}
