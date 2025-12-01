import { useState } from "react";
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

type PageType = "announcements" | "events" | "assignments" | "documents";

interface AdminPageProps {
  type: PageType;
}

// todo: remove mock functionality
const mockAnnouncements = [
  { id: 1, title: "Spirit Week Starts Monday", priority: "high", date: "Nov 5, 2024" },
  { id: 2, title: "Parent-Teacher Conferences", priority: "normal", date: "Nov 3, 2024" },
  { id: 3, title: "Cafeteria Menu Update", priority: "low", date: "Nov 1, 2024" },
];

const mockEvents = [
  { id: 1, title: "Science Fair", date: "Nov 8, 2024", time: "9:00 AM", location: "Gymnasium" },
  { id: 2, title: "Basketball Game", date: "Nov 12, 2024", time: "4:00 PM", location: "Main Court" },
  { id: 3, title: "Winter Concert", date: "Dec 15, 2024", time: "7:00 PM", location: "Auditorium" },
];

const mockAssignments = [
  { id: 1, title: "Chapter 5 Problems", subject: "Mathematics", dueDate: "Nov 8, 2024", grade: "10" },
  { id: 2, title: "Book Report Draft", subject: "English", dueDate: "Nov 9, 2024", grade: "11" },
  { id: 3, title: "Lab Report", subject: "Science", dueDate: "Nov 10, 2024", grade: "10" },
];

const mockDocuments = [
  { id: 1, title: "Student Handbook 2024", type: "PDF", uploadedAt: "Oct 15, 2024" },
  { id: 2, title: "School Calendar", type: "PDF", uploadedAt: "Aug 20, 2024" },
  { id: 3, title: "Dress Code Policy", type: "DOC", uploadedAt: "Sep 1, 2024" },
];

const titles: Record<PageType, string> = {
  announcements: "Announcements",
  events: "Events",
  assignments: "Assignments",
  documents: "Documents",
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

  const handleEdit = (row: Record<string, unknown>) => {
    console.log("Edit:", row);
    toast({ title: "Edit", description: `Editing ${row.title}` });
  };

  const handleDelete = (row: Record<string, unknown>) => {
    console.log("Delete:", row);
    toast({ title: "Deleted", description: `${row.title} has been deleted` });
  };

  const getTableConfig = () => {
    switch (type) {
      case "announcements":
        return {
          columns: [
            { key: "title", label: "Title" },
            { key: "priority", label: "Priority", render: (val: unknown) => getPriorityBadge(String(val)) },
            { key: "date", label: "Date" },
          ],
          data: mockAnnouncements,
        };
      case "events":
        return {
          columns: [
            { key: "title", label: "Title" },
            { key: "date", label: "Date" },
            { key: "time", label: "Time" },
            { key: "location", label: "Location" },
          ],
          data: mockEvents,
        };
      case "assignments":
        return {
          columns: [
            { key: "title", label: "Title" },
            { key: "subject", label: "Subject" },
            { key: "dueDate", label: "Due Date" },
            { key: "grade", label: "Grade", render: (val: unknown) => `Grade ${val}` },
          ],
          data: mockAssignments,
        };
      case "documents":
        return {
          columns: [
            { key: "title", label: "Title" },
            { key: "type", label: "Type", render: (val: unknown) => <Badge variant="outline">{String(val)}</Badge> },
            { key: "uploadedAt", label: "Uploaded" },
          ],
          data: mockDocuments,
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
        <DocumentUpload />
        <DataTable
          title="Uploaded Documents"
          columns={tableConfig.columns}
          data={tableConfig.data as Record<string, unknown>[]}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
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

      <DataTable
        title={`All ${titles[type]}`}
        columns={tableConfig.columns}
        data={tableConfig.data as Record<string, unknown>[]}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Add New {type.slice(0, -1).charAt(0).toUpperCase() + type.slice(1, -1)}</DialogTitle>
          </DialogHeader>
          <DataForm
            type={type.slice(0, -1) as "announcement" | "event" | "assignment"}
            onSuccess={() => setIsDialogOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
