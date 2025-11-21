import { useState } from "react";
import { Plus, Search, Calendar as CalendarIcon, MapPin, Clock, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function EventosPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("todos");

  // Mock data
  const events = [
    {
      id: "1",
      name: "Culto de Celebração",
      type: "CULTO",
      date: "2024-01-28",
      startTime: "10:00",
      endTime: "12:00",
      location: "Templo Principal",
      status: "CONFIRMADO",
      participants: 250,
      ministry: "Louvor",
    },
    {
      id: "2",
      name: "Ensaio Banda",
      type: "ENSAIO",
      date: "2024-01-27",
      startTime: "18:00",
      endTime: "20:00",
      location: "Sala de Música",
      status: "PLANEJADO",
      participants: 12,
      ministry: "Louvor",
    },
    {
      id: "3",
      name: "Conferência de Jovens",
      type: "EVENTO_ESPECIAL",
      date: "2024-02-10",
      startTime: "19:00",
      endTime: "22:00",
      location: "Auditório",
      status: "CONFIRMADO",
      participants: 180,
      ministry: "Jovens",
    },
    {
      id: "4",
      name: "Reunião de Líderes",
      type: "REUNIAO",
      date: "2024-01-29",
      startTime: "19:30",
      endTime: "21:00",
      location: "Sala de Reuniões",
      status: "PLANEJADO",
      participants: 15,
      ministry: null,
    },
  ];

  const statusColors: Record<string, string> = {
    PLANEJADO: "secondary",
    CONFIRMADO: "default",
    CANCELADO: "destructive",
    CONCLUIDO: "outline",
  };

  const statusLabels: Record<string, string> = {
    PLANEJADO: "Planejado",
    CONFIRMADO: "Confirmado",
    CANCELADO: "Cancelado",
    CONCLUIDO: "Concluído",
  };

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTab = activeTab === "todos" || event.type === activeTab;
    return matchesSearch && matchesTab;
  });

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("pt-BR", {
      day: "2-digit",
      month: "short",
    }).format(date);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-card-foreground">Eventos</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Gerencie os eventos e atividades da igreja
          </p>
        </div>
        <Button data-testid="button-add-event">
          <Plus className="w-4 h-4 mr-2" />
          Novo Evento
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Buscar eventos..."
          className="pl-9"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          data-testid="input-search-event"
        />
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="todos" data-testid="tab-all">Todos</TabsTrigger>
          <TabsTrigger value="CULTO" data-testid="tab-worship">Cultos</TabsTrigger>
          <TabsTrigger value="ENSAIO" data-testid="tab-rehearsal">Ensaios</TabsTrigger>
          <TabsTrigger value="EVENTO_ESPECIAL" data-testid="tab-special">Especiais</TabsTrigger>
          <TabsTrigger value="REUNIAO" data-testid="tab-meeting">Reuniões</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredEvents.map((event) => (
              <Card
                key={event.id}
                className="hover-elevate"
                data-testid={`event-card-${event.id}`}
              >
                <CardHeader className="flex flex-row items-start justify-between gap-4 pb-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start gap-2 flex-wrap">
                      <CardTitle className="text-base">{event.name}</CardTitle>
                      <Badge variant={statusColors[event.status] as any}>
                        {statusLabels[event.status]}
                      </Badge>
                    </div>
                    {event.ministry && (
                      <p className="text-xs text-muted-foreground mt-1">
                        {event.ministry}
                      </p>
                    )}
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="text-sm font-semibold text-primary">
                      {formatDate(event.date)}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>
                      {event.startTime} - {event.endTime}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span>{event.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="w-4 h-4" />
                    <span>{event.participants} participantes</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Empty State */}
          {filteredEvents.length === 0 && (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <CalendarIcon className="w-12 h-12 text-muted-foreground mb-4" />
                <p className="text-lg font-medium text-card-foreground">
                  Nenhum evento encontrado
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Tente ajustar sua busca ou criar um novo evento
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
