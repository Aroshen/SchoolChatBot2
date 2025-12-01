import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus } from "lucide-react";
import DataForm from "./DataForm";
import DataTable from "./DataTable";
import DocumentUpload from "./DocumentUpload";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Skeleton } from "@/components/ui/skeleton";
import type { Announcement, Event, Assignment, Document } from "@shared/schema";

type PageType = "announcements" | "events" | "assignments" | "documents";

interface AdminPageProps {
  type: PageType;
}

const titles: Record<PageType, string> = {
  announcements: "Announcements",
  events: "Events",
  assignments: "Assignments",
  documents: "Documents",
};

const apiEndpoints: Record<PageType, string> = {
  announcements: "/api/announcements",
  events: "/api/events",
  assignments: "/api/assignments",
  documents: "/api/documents",
};

const getPriorityBadge = (priority: string) => {
  const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
    low: "secondary",
    normal: "default",
    high: "destructive",
    urgent: "destructive",
  };
  return <Badge variant={variants[priority] || "default"}>{priority}</Badge>;
};

export default function AdminPage({ type }: AdminPageProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();
  const endpoint = apiEndpoints[type];

  const { data, isLoading } = useQuery<Announcement[] | Event[] | Assignment[] | Document[]>({
    queryKey: [endpoint],
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `${endpoint}/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [endpoint] });
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
      toast({ title: "Deleted", description: "Item has been deleted successfully" });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to delete item", variant: "destructive" });
    },
  });

  const handleDelete = (row: Record<string, unknown>) => {
    if (confirm("Are you sure you want to delete this item?")) {
      deleteMutation.mutate(row.id as string);
    }
  };

  const handleSuccess = () => {
    setIsDialogOpen(false);
    queryClient.invalidateQueries({ queryKey: [endpoint] });
    queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
  };

  const getTableConfig = () => {
    switch (type) {
      case "announcements":
        return {
          columns: [
            { key: "title", label: "Title" },
            { key: "priority", label: "Priority", render: (val: unknown) => getPriorityBadge(String(val)) },
            { key: "createdAt", label: "Date", render: (val: unknown) => new Date(val as string).toLocaleDateString() },
          ],
        };
      case "events":
        return {
          columns: [
            { key: "title", label: "Title" },
            { key: "date", label: "Date", render: (val: unknown) => new Date(val as string).toLocaleDateString() },
            { key: "time", label: "Time" },
            { key: "location", label: "Location" },
          ],
        };
      case "assignments":
        return {
          columns: [
            { key: "title", label: "Title" },
            { key: "subject", label: "Subject" },
            { key: "dueDate", label: "Due Date", render: (val: unknown) => new Date(val as string).toLocaleDateString() },
            { key: "grade", label: "Grade", render: (val: unknown) => `Grade ${val}` },
          ],
        };
      case "documents":
        return {
          columns: [
            { key: "title", label: "Title" },
            { key: "fileType", label: "Type", render: (val: unknown) => <Badge variant="outline">{String(val)}</Badge> },
            { key: "uploadedAt", label: "Uploaded", render: (val: unknown) => new Date(val as string).toLocaleDateString() },
          ],
        };
    }
  };

  const tableConfig = getTableConfig();

  if (type === "documents") {
    return (
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-2xl font-semibold" data-testid="text-page-title">{titles[type]}</h1>
            <p className="text-muted-foreground">Upload and manage school documents</p>
          </div>
        </div>
        <DocumentUpload onSuccess={handleSuccess} />
        {isLoading ? (
          <Skeleton className="h-64" />
        ) : (
          <DataTable
            title="Uploaded Documents"
            columns={tableConfig.columns}
            data={(data || []) as Record<string, unknown>[]}
            onDelete={handleDelete}
          />
        )}
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-semibold" data-testid="text-page-title">{titles[type]}</h1>
          <p className="text-muted-foreground">Manage school {type}</p>
        </div>
        <Button onClick={() => setIsDialogOpen(true)} data-testid="button-add-new">
          <Plus className="h-4 w-4 mr-2" />
          Add {type.slice(0, -1)}
        </Button>
      </div>

      {isLoading ? (
        <Skeleton className="h-64" />
      ) : (
        <DataTable
          title={`All ${titles[type]}`}
          columns={tableConfig.columns}
          data={(data || []) as Record<string, unknown>[]}
          onDelete={handleDelete}
        />
      )}

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Add New {type.slice(0, -1).charAt(0).toUpperCase() + type.slice(1, -1)}</DialogTitle>
          </DialogHeader>
          <DataForm
            type={type.slice(0, -1) as "announcement" | "event" | "assignment"}
            onSuccess={handleSuccess}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
