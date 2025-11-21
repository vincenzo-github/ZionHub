import { Trophy, Award, Star, Medal, Crown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

export default function GamificacaoPage() {
  // Mock data
  const leaderboard = [
    { id: "1", name: "Ana Silva", level: 15, points: 1600, nextLevelPoints: 1700, achievements: 12 },
    { id: "2", name: "Carlos Souza", level: 14, points: 1420, nextLevelPoints: 1500, achievements: 10 },
    { id: "3", name: "Bruno Lima", level: 12, points: 1250, nextLevelPoints: 1300, achievements: 8 },
    { id: "4", name: "Mariana Costa", level: 12, points: 1210, nextLevelPoints: 1300, achievements: 9 },
    { id: "5", name: "Felipe Alves", level: 11, points: 1180, nextLevelPoints: 1200, achievements: 7 },
    { id: "6", name: "Juliana Santos", level: 10, points: 1050, nextLevelPoints: 1100, achievements: 6 },
    { id: "7", name: "Roberto Dias", level: 9, points: 920, nextLevelPoints: 1000, achievements: 5 },
    { id: "8", name: "Camila Rocha", level: 8, points: 810, nextLevelPoints: 900, achievements: 4 },
  ];

  const achievements = [
    {
      id: "1",
      title: "Primeiro Passo",
      description: "Participou do primeiro evento",
      icon: Star,
      color: "bg-blue-500",
    },
    {
      id: "2",
      title: "Dedicado",
      description: "Participou de 10 eventos",
      icon: Award,
      color: "bg-purple-500",
    },
    {
      id: "3",
      title: "Líder em Formação",
      description: "Serviu em 5 ministérios diferentes",
      icon: Crown,
      color: "bg-yellow-500",
    },
    {
      id: "4",
      title: "Sempre Presente",
      description: "100% de presença no mês",
      icon: Medal,
      color: "bg-green-500",
    },
  ];

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Crown className="w-5 h-5 text-yellow-500" />;
    if (rank === 2) return <Medal className="w-5 h-5 text-gray-400" />;
    if (rank === 3) return <Award className="w-5 h-5 text-orange-600" />;
    return null;
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-card-foreground flex items-center gap-2">
          <Trophy className="w-7 h-7 text-primary" />
          Gamificação
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Acompanhe o engajamento e conquistas dos voluntários
        </p>
      </div>

      {/* Top 3 Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {leaderboard.slice(0, 3).map((user, index) => {
          const initials = user.name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase()
            .slice(0, 2);

          const bgGradient =
            index === 0
              ? "bg-gradient-to-br from-yellow-400 to-yellow-600"
              : index === 1
              ? "bg-gradient-to-br from-gray-300 to-gray-500"
              : "bg-gradient-to-br from-orange-400 to-orange-600";

          return (
            <Card
              key={user.id}
              className={`${bgGradient} text-white border-0`}
              data-testid={`top-user-${index + 1}`}
            >
              <CardContent className="p-6">
                <div className="flex flex-col items-center text-center">
                  <div className="relative mb-4">
                    <Avatar className="w-20 h-20 border-4 border-white/30">
                      <AvatarFallback className="bg-white/20 text-white text-lg font-bold">
                        {initials}
                      </AvatarFallback>
                    </Avatar>
                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2">
                      <div className="bg-white rounded-full p-1.5">
                        {getRankIcon(index + 1)}
                      </div>
                    </div>
                  </div>
                  <h3 className="font-bold text-lg mb-1">{user.name}</h3>
                  <p className="text-sm opacity-90 mb-3">
                    Nível {user.level} • {user.points} pontos
                  </p>
                  <Badge className="bg-white/20 text-white border-white/30">
                    {user.achievements} conquistas
                  </Badge>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Leaderboard */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-primary" />
              Ranking Completo
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {leaderboard.map((user, index) => {
                const initials = user.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .toUpperCase()
                  .slice(0, 2);

                const progressToNextLevel =
                  ((user.points - (user.nextLevelPoints - 100)) / 100) * 100;

                return (
                  <div
                    key={user.id}
                    className="flex items-center gap-4 p-3 rounded-lg bg-muted/50 hover-elevate"
                    data-testid={`leaderboard-user-${user.id}`}
                  >
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <span className="text-lg font-bold text-muted-foreground w-6 text-center">
                        {index + 1}
                      </span>
                      <Avatar className="w-10 h-10">
                        <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                          {initials}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">{user.name}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Progress value={progressToNextLevel} className="h-1.5 flex-1" />
                          <span className="text-xs text-muted-foreground whitespace-nowrap">
                            Nível {user.level}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-primary">{user.points}</p>
                      <p className="text-xs text-muted-foreground">pontos</p>
                    </div>
                    {getRankIcon(index + 1)}
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Achievements */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="w-5 h-5 text-primary" />
              Conquistas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {achievements.map((achievement) => {
                const Icon = achievement.icon;
                return (
                  <div
                    key={achievement.id}
                    className="flex items-start gap-3 p-3 rounded-lg bg-muted/50 hover-elevate"
                    data-testid={`achievement-${achievement.id}`}
                  >
                    <div className={`p-2 rounded-lg ${achievement.color} text-white flex-shrink-0`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm">{achievement.title}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {achievement.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
