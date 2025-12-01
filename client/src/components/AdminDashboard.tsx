import { Megaphone, Calendar, BookOpen, FileText, Users, MessageSquare } from "lucide-react";
import StatCard from "./StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// todo: remove mock functionality
const recentActivity = [
  { type: "announcement", title: "Spirit Week Announcement", time: "2 hours ago" },
  { type: "event", title: "Science Fair added", time: "5 hours ago" },
  { type: "assignment", title: "Math Chapter 5 updated", time: "1 day ago" },
  { type: "document", title: "Student Handbook uploaded", time: "2 days ago" },
];

const getActivityIcon = (type: string) => {
  switch (type) {
    case "announcement": return Megaphone;
    case "event": return Calendar;
    case "assignment": return BookOpen;
    case "document": return FileText;
    default: return MessageSquare;
  }
};

export default function AdminDashboard() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold" data-testid="text-dashboard-title">Dashboard</h1>
        <p className="text-muted-foreground">Overview of your school information system</p>
      </div>

      {/* todo: remove mock functionality - replace with real data */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard
          title="Announcements"
          value={12}
          icon={Megaphone}
          description="3 new this week"
        />
        <StatCard
          title="Upcoming Events"
          value={8}
          icon={Calendar}
          description="Next: Science Fair"
        />
        <StatCard
          title="Active Assignments"
          value={24}
          icon={BookOpen}
          description="5 due this week"
        />
        <StatCard
          title="Documents"
          value={15}
          icon={FileText}
          description="2 recently uploaded"
        />
        <StatCard
          title="Chat Sessions"
          value={156}
          icon={MessageSquare}
          description="Today"
        />
        <StatCard
          title="Active Users"
          value={342}
          icon={Users}
          description="Parents, students, teachers"
        />
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-4">
          <CardTitle className="text-xl">Recent Activity</CardTitle>
          <Badge variant="secondary" className="text-xs">Last 7 days</Badge>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => {
              const Icon = getActivityIcon(activity.type);
              return (
                <div
                  key={index}
                  className="flex items-center gap-4 py-2"
                  data-testid={`activity-item-${index}`}
                >
                  <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                    <Icon className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{activity.title}</p>
                    <p className="text-xs text-muted-foreground capitalize">{activity.type}</p>
                  </div>
                  <span className="text-xs text-muted-foreground flex-shrink-0">{activity.time}</span>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
