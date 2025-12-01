import { useQuery } from "@tanstack/react-query";
import { Megaphone, Calendar, BookOpen, FileText } from "lucide-react";
import StatCard from "./StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { Announcement, Event, Assignment, Document } from "@shared/schema";

export default function AdminDashboard() {
  const { data: stats, isLoading: statsLoading } = useQuery<{
    announcements: number;
    events: number;
    assignments: number;
    documents: number;
  }>({
    queryKey: ["/api/stats"],
  });

  const { data: announcements } = useQuery<Announcement[]>({
    queryKey: ["/api/announcements"],
  });

  const { data: events } = useQuery<Event[]>({
    queryKey: ["/api/events"],
  });

  const recentActivity = [
    ...(announcements?.slice(0, 2).map(a => ({
      type: "announcement" as const,
      title: a.title,
      time: new Date(a.createdAt).toLocaleDateString(),
      icon: Megaphone,
    })) || []),
    ...(events?.slice(0, 2).map(e => ({
      type: "event" as const,
      title: e.title,
      time: new Date(e.date).toLocaleDateString(),
      icon: Calendar,
    })) || []),
  ].slice(0, 4);

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold" data-testid="text-dashboard-title">Dashboard</h1>
        <p className="text-muted-foreground">Overview of your school information system</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statsLoading ? (
          <>
            <Skeleton className="h-32" />
            <Skeleton className="h-32" />
            <Skeleton className="h-32" />
            <Skeleton className="h-32" />
          </>
        ) : (
          <>
            <StatCard
              title="Announcements"
              value={stats?.announcements || 0}
              icon={Megaphone}
            />
            <StatCard
              title="Upcoming Events"
              value={stats?.events || 0}
              icon={Calendar}
            />
            <StatCard
              title="Assignments"
              value={stats?.assignments || 0}
              icon={BookOpen}
            />
            <StatCard
              title="Documents"
              value={stats?.documents || 0}
              icon={FileText}
            />
          </>
        )}
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-4">
          <CardTitle className="text-xl">Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          {recentActivity.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">
              No recent activity. Start by adding announcements, events, or assignments.
            </p>
          ) : (
            <div className="space-y-4">
              {recentActivity.map((activity, index) => {
                const Icon = activity.icon;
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
          )}
        </CardContent>
      </Card>
    </div>
  );
}
