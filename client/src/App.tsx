import { useEffect, useState } from "react";
import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { AppHeader } from "@/components/layout/app-header";
import { useAuthStore } from "@/lib/auth-store";
import { useThemeStore } from "@/lib/theme-store";

// Pages
import LoginPage from "@/pages/login";
import DashboardPage from "@/pages/dashboard";
import MinisteriosPage from "@/pages/ministerios";
import EventosPage from "@/pages/eventos";
import TemplatesPage from "@/pages/templates";
import SetlistPage from "@/pages/setlist";
import InventarioPage from "@/pages/inventario";
import VoluntariosPage from "@/pages/voluntarios";
import GamificacaoPage from "@/pages/gamificacao";
import NotFound from "@/pages/not-found";

// Protected route wrapper
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuthStore();

  if (!isAuthenticated) {
    return <Redirect to="/login" />;
  }

  return <>{children}</>;
}

// Layout for authenticated pages
function DashboardLayout({ children }: { children: React.ReactNode }) {
  const sidebarStyle = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  return (
    <SidebarProvider style={sidebarStyle as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar />
        <div className="flex flex-col flex-1 overflow-hidden">
          <AppHeader />
          <main className="flex-1 overflow-y-auto bg-background">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}

function Router() {
  return (
    <Switch>
      {/* Public routes */}
      <Route path="/login" component={LoginPage} />

      {/* Protected routes */}
      <Route path="/dashboard">
        {() => (
          <ProtectedRoute>
            <DashboardLayout>
              <DashboardPage />
            </DashboardLayout>
          </ProtectedRoute>
        )}
      </Route>

      <Route path="/ministerios">
        {() => (
          <ProtectedRoute>
            <DashboardLayout>
              <MinisteriosPage />
            </DashboardLayout>
          </ProtectedRoute>
        )}
      </Route>

      <Route path="/eventos">
        {() => (
          <ProtectedRoute>
            <DashboardLayout>
              <EventosPage />
            </DashboardLayout>
          </ProtectedRoute>
        )}
      </Route>

      <Route path="/templates">
        {() => (
          <ProtectedRoute>
            <DashboardLayout>
              <TemplatesPage />
            </DashboardLayout>
          </ProtectedRoute>
        )}
      </Route>

      <Route path="/setlist">
        {() => (
          <ProtectedRoute>
            <DashboardLayout>
              <SetlistPage />
            </DashboardLayout>
          </ProtectedRoute>
        )}
      </Route>

      <Route path="/inventario">
        {() => (
          <ProtectedRoute>
            <DashboardLayout>
              <InventarioPage />
            </DashboardLayout>
          </ProtectedRoute>
        )}
      </Route>

      <Route path="/voluntarios">
        {() => (
          <ProtectedRoute>
            <DashboardLayout>
              <VoluntariosPage />
            </DashboardLayout>
          </ProtectedRoute>
        )}
      </Route>

      <Route path="/gamificacao">
        {() => (
          <ProtectedRoute>
            <DashboardLayout>
              <GamificacaoPage />
            </DashboardLayout>
          </ProtectedRoute>
        )}
      </Route>

      {/* Root redirect */}
      <Route path="/">
        {() => <Redirect to="/login" />}
      </Route>

      {/* 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const { theme, setTheme } = useThemeStore();
  const { setUser, clearAuth } = useAuthStore();
  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize auth on mount - check if token is valid
  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const response = await fetch('/api/auth/me', {
            headers: { Authorization: `Bearer ${token}` },
          });
          if (response.ok) {
            const { user } = await response.json();
            setUser(user, token);
          } else {
            clearAuth();
          }
        } catch (error) {
          clearAuth();
        }
      }
      setIsInitialized(true);
    };

    initAuth();
  }, [setUser, clearAuth]);

  // Initialize theme on mount
  useEffect(() => {
    setTheme(theme);
  }, [theme, setTheme]);

  // Don't render routes until auth is initialized
  if (!isInitialized) {
    return null;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
