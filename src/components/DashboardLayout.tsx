import { ReactNode } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { useMockData } from "@/contexts/MockDataContext";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

export function DashboardLayout({ children }: { children: ReactNode }) {
  const { useMock, toggleMock } = useMockData();

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col">
          <header className="h-14 flex items-center justify-between border-b border-border px-4">
            <SidebarTrigger />
            <div className="flex items-center gap-2">
              <Label htmlFor="mock-toggle" className="text-xs text-muted-foreground">
                Mock Data
              </Label>
              <Switch id="mock-toggle" checked={useMock} onCheckedChange={toggleMock} />
            </div>
          </header>
          <main className="flex-1 p-6 overflow-auto">{children}</main>
        </div>
      </div>
    </SidebarProvider>
  );
}
