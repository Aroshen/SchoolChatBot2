import { useState, useCallback } from "react";
import { Upload, FileText, X, CheckCircle } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";

interface DocumentUploadProps {
  onSuccess?: () => void;
}

export default function DocumentUpload({ onSuccess }: DocumentUploadProps) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [fileType, setFileType] = useState("PDF");
  const { toast } = useToast();

  const mutation = useMutation({
    mutationFn: async (data: { title: string; content: string; fileType: string }) => {
      const response = await apiRequest("POST", "/api/documents", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Document added",
        description: "Your document has been saved successfully",
      });
      setTitle("");
      setContent("");
      queryClient.invalidateQueries({ queryKey: ["/api/documents"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
      onSuccess?.();
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to save document",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      toast({
        title: "Missing information",
        description: "Please provide both a title and content for the document",
        variant: "destructive",
      });
      return;
    }
    mutation.mutate({ title, content, fileType });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Add Document</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="doc-title">Document Title</Label>
            <Input
              id="doc-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Student Handbook 2024"
              data-testid="input-document-title"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="doc-content">Document Content</Label>
            <Textarea
              id="doc-content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Paste or type the document content here. This content will be searchable by the chatbot."
              className="min-h-[200px]"
              data-testid="input-document-content"
            />
          </div>
          <div className="flex items-center gap-4">
            <div className="space-y-2 flex-1">
              <Label htmlFor="doc-type">Document Type</Label>
              <select
                id="doc-type"
                value={fileType}
                onChange={(e) => setFileType(e.target.value)}
                className="w-full h-9 px-3 rounded-md border bg-background"
                data-testid="select-document-type"
              >
                <option value="PDF">PDF</option>
                <option value="DOC">Document</option>
                <option value="Policy">Policy</option>
                <option value="Handbook">Handbook</option>
                <option value="FAQ">FAQ</option>
              </select>
            </div>
            <Button
              type="submit"
              disabled={mutation.isPending}
              className="mt-7"
              data-testid="button-save-document"
            >
              {mutation.isPending ? "Saving..." : "Save Document"}
            </Button>
          </div>
        </form>
        <div className="mt-4 p-4 bg-muted rounded-lg">
          <p className="text-sm text-muted-foreground">
            <strong>Tip:</strong> Paste the full text content of your documents here. The chatbot will search through this content to answer user questions about school policies, handbooks, and other information.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
