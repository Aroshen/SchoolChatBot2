import DocumentUpload from "../DocumentUpload";
import { ThemeProvider } from "@/context/ThemeContext";
import { Toaster } from "@/components/ui/toaster";

export default function DocumentUploadExample() {
  return (
    <ThemeProvider>
      <div className="p-6 bg-background max-w-2xl">
        <DocumentUpload />
      </div>
      <Toaster />
    </ThemeProvider>
  );
}
