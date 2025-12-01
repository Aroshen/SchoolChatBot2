import AdminDashboard from "../AdminDashboard";
import { ThemeProvider } from "@/context/ThemeContext";

export default function AdminDashboardExample() {
  return (
    <ThemeProvider>
      <div className="bg-background">
        <AdminDashboard />
      </div>
    </ThemeProvider>
  );
}
