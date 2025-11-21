import { useQuery } from "@tanstack/react-query";
import { Church, Calendar, Users as UsersIcon, User, Mic, Speaker, Cable } from "lucide-react";
import { StatCard } from "@/components/dashboard/stat-card";
import { GamificationCard } from "@/components/dashboard/gamification-card";
import { CalendarWidget } from "@/components/dashboard/calendar-widget";
import { InventoryWidget } from "@/components/dashboard/inventory-widget";
import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardPage() {
  // Fetch dashboard stats
  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ['/api/stats'],
  });

  // Fetch gamification leaderboard
  const { data: leaderboard, isLoading: leaderboardLoading } = useQuery({
    queryKey: ['/api/gamification/leaderboard'],
  });

  // Fetch inventory items with low stock
  const { data: inventory, isLoading: inventoryLoading } = useQuery({
    queryKey: ['/api/inventory'],
  });

  const gamificationUsers = leaderboard?.slice(0, 5).map((item: any, index: number) => ({
    id: item.user?.id || '',
    name: item.user?.name || 'Usuário',
    level: item.level,
    points: item.points,
    rank: index + 1,
  })) || [];

  const calendarEvents = [
    { date: 8, hasEvent: true },
    { date: 15, hasEvent: true },
    { date: 22, hasEvent: true },
  ];

  const inventoryItems = inventory
    ?.filter((item: any) => item.quantity <= item.min_quantity)
    .slice(0, 3)
    .map((item: any) => ({
      id: item.id,
      name: item.name,
      quantity: item.quantity,
      minQuantity: item.min_quantity,
      icon: item.category === 'EQUIPAMENTO' ? (
        item.name.toLowerCase().includes('microfone') ? <Mic className="w-5 h-5" /> :
        item.name.toLowerCase().includes('caixa') ? <Speaker className="w-5 h-5" /> :
        <Cable className="w-5 h-5" />
      ) : null,
    })) || [];

  return (
    <div className="p-6 space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-primary to-primary/80 rounded-lg p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">Dashboard</h1>
        <p className="text-primary-foreground/90">
          Bem-vindo de volta! Aqui está um resumo das atividades da sua igreja.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statsLoading ? (
          <>
            {[1, 2, 3, 4].map(i => (
              <Skeleton key={i} className="h-32 rounded-lg" />
            ))}
          </>
        ) : (
          <>
            <StatCard
              icon={Church}
              label="Total de Ministérios"
              value={stats?.ministries || 0}
              iconBgColor="bg-primary/10"
              iconColor="text-primary"
              testId="stat-ministries"
            />
            <StatCard
              icon={Calendar}
              label="Total de Eventos"
              value={stats?.events || 0}
              iconBgColor="bg-orange-100 dark:bg-orange-900/20"
              iconColor="text-orange-600 dark:text-orange-400"
              testId="stat-events"
            />
            <StatCard
              icon={UsersIcon}
              label="Total de Líderes"
              value={stats?.leaders || 0}
              iconBgColor="bg-blue-100 dark:bg-blue-900/20"
              iconColor="text-blue-600 dark:text-blue-400"
              testId="stat-leaders"
            />
            <StatCard
              icon={User}
              label="Total de Voluntários"
              value={stats?.volunteers || 0}
              iconBgColor="bg-green-100 dark:bg-green-900/20"
              iconColor="text-green-600 dark:text-green-400"
              testId="stat-volunteers"
            />
          </>
        )}
      </div>

      {/* Widgets Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {leaderboardLoading ? (
          <Skeleton className="h-96 rounded-lg" />
        ) : (
          <GamificationCard users={gamificationUsers} />
        )}
        <CalendarWidget events={calendarEvents} />
      </div>

      {/* Inventory Widget */}
      {inventoryLoading ? (
        <Skeleton className="h-64 rounded-lg" />
      ) : (
        <InventoryWidget items={inventoryItems} />
      )}
    </div>
  );
}
