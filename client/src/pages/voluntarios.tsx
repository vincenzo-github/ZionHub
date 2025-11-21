import { useState } from "react";
import { Plus, Search, Mail, Phone, Church } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

export default function VoluntariosPage() {
  const [searchQuery, setSearchQuery] = useState("");

  // Mock data
  const volunteers = [
    {
      id: "1",
      name: "Ana Silva",
      email: "ana.silva@email.com",
      phone: "(11) 98888-8888",
      ministry: "Louvor",
      position: "Vocalista",
      isActive: true,
      joinedAt: "2023-01-15",
    },
    {
      id: "2",
      name: "Carlos Souza",
      email: "carlos@email.com",
      phone: "(11) 97777-7777",
      ministry: "Mídia",
      position: "Fotógrafo",
      isActive: true,
      joinedAt: "2023-03-20",
    },
    {
      id: "3",
      name: "Bruno Lima",
      email: "bruno.lima@email.com",
      phone: "(11) 96666-6666",
      ministry: "Infantil",
      position: "Professor",
      isActive: true,
      joinedAt: "2023-02-10",
    },
    {
      id: "4",
      name: "Mariana Costa",
      email: "mariana@email.com",
      phone: "(11) 95555-5555",
      ministry: "Louvor",
      position: "Tecladista",
      isActive: false,
      joinedAt: "2022-11-05",
    },
  ];

  const filteredVolunteers = volunteers.filter((volunteer) =>
    volunteer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    volunteer.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    volunteer.ministry.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const ministryColors: Record<string, string> = {
    Louvor: "#5CC9C5",
    Mídia: "#3B82F6",
    Infantil: "#F59E0B",
    Intercessão: "#8B5CF6",
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-card-foreground">Voluntários</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Gerencie os voluntários da sua igreja
          </p>
        </div>
        <Button data-testid="button-add-volunteer">
          <Plus className="w-4 h-4 mr-2" />
          Novo Voluntário
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Buscar voluntários..."
          className="pl-9"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          data-testid="input-search-volunteer"
        />
      </div>

      {/* Volunteers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredVolunteers.map((volunteer) => {
          const initials = volunteer.name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase()
            .slice(0, 2);

          return (
            <Card
              key={volunteer.id}
              className="hover-elevate"
              data-testid={`volunteer-card-${volunteer.id}`}
            >
              <CardHeader className="pb-4">
                <div className="flex items-start gap-4">
                  <Avatar className="w-12 h-12">
                    <AvatarFallback
                      className="text-sm font-semibold"
                      style={{
                        backgroundColor: `${ministryColors[volunteer.ministry]}20`,
                        color: ministryColors[volunteer.ministry],
                      }}
                    >
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-base truncate">
                      {volunteer.name}
                    </h3>
                    <p className="text-sm text-muted-foreground truncate">
                      {volunteer.position}
                    </p>
                  </div>
                  <Badge variant={volunteer.isActive ? "default" : "secondary"}>
                    {volunteer.isActive ? "Ativo" : "Inativo"}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Church className="w-4 h-4 flex-shrink-0" />
                  <span className="truncate">{volunteer.ministry}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  <span className="truncate">{volunteer.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="w-4 h-4 flex-shrink-0" />
                  <span>{volunteer.phone}</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredVolunteers.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Search className="w-12 h-12 text-muted-foreground mb-4" />
            <p className="text-lg font-medium text-card-foreground">
              Nenhum voluntário encontrado
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Tente ajustar sua busca ou adicionar um novo voluntário
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
