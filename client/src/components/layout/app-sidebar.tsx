import { Link, useLocation } from "wouter";
import {
  Church,
  LayoutDashboard,
  Calendar,
  FileText,
  Music,
  Package,
  Users,
  Trophy,
  LogOut,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { useAuthStore } from "@/lib/auth-store";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard", testId: "link-dashboard" },
  { icon: Church, label: "Ministérios", href: "/ministerios", testId: "link-ministerios" },
  { icon: Calendar, label: "Eventos", href: "/eventos", testId: "link-eventos" },
  { icon: FileText, label: "Templates", href: "/templates", testId: "link-templates" },
  { icon: Music, label: "Setlist", href: "/setlist", testId: "link-setlist" },
  { icon: Package, label: "Inventário", href: "/inventario", testId: "link-inventario" },
  { icon: Users, label: "Voluntários", href: "/voluntarios", testId: "link-voluntarios" },
  { icon: Trophy, label: "Gamificação", href: "/gamificacao", testId: "link-gamificacao" },
];

export function AppSidebar() {
  const [location] = useLocation();
  const { logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    window.location.href = "/login";
  };

  return (
    <Sidebar>
      <SidebarContent>
        {/* Logo */}
        <div className="px-6 py-6 border-b border-sidebar-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <Church className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-sidebar-foreground">ZionHub</span>
          </div>
        </div>

        {/* Menu */}
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = location === item.href;

                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      data-testid={item.testId}
                    >
                      <Link href={item.href}>
                        <Icon className="w-5 h-5" />
                        <span>{item.label}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* Footer - Logout */}
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton onClick={handleLogout} data-testid="button-logout">
              <LogOut className="w-5 h-5" />
              <span>Sair</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
