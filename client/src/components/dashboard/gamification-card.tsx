import { Trophy, Award } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

interface GamificationUser {
  id: string;
  name: string;
  level: number;
  points: number;
  rank: number;
}

interface GamificationCardProps {
  users: GamificationUser[];
}

export function GamificationCard({ users }: GamificationCardProps) {
  return (
    <Card className="bg-gradient-to-br from-purple-500 to-purple-700 text-white border-0">
      <CardHeader className="flex flex-row items-center justify-between gap-4 pb-4">
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <Trophy className="w-5 h-5" />
          Gamificação
        </CardTitle>
        <button
          className="text-sm text-purple-100 hover:text-white transition-colors"
          data-testid="link-gamification-view-all"
        >
          Ver Todos
        </button>
      </CardHeader>
      <CardContent className="space-y-3">
        {users.map((user) => {
          const initials = user.name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase()
            .slice(0, 2);

          return (
            <div
              key={user.id}
              className="flex items-center gap-3 p-3 rounded-lg bg-white/10 backdrop-blur-sm hover-elevate"
              data-testid={`gamification-user-${user.id}`}
            >
              <Avatar className="w-10 h-10 border-2 border-white/20">
                <AvatarFallback className="bg-purple-600 text-white font-semibold">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{user.name}</p>
                <p className="text-xs text-purple-100">Nível {user.level} - {user.points}pts</p>
              </div>
              {user.rank === 1 && (
                <Award className="w-5 h-5 text-yellow-300 flex-shrink-0" />
              )}
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
