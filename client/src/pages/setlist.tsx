import { Plus, Search, Music, Calendar, Users, Edit, Trash2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function SetlistPage() {
  const [searchQuery, setSearchQuery] = useState("");

  // Mock data
  const setlists = [
    {
      id: "1",
      name: "Culto de Domingo - 28/01",
      event: "Culto de Celebração",
      date: "2024-01-28",
      songs: [
        "Reckless Love",
        "Goodness of God",
        "Way Maker",
        "Holy Forever",
      ],
      createdBy: "Maria Costa",
      notes: "Tema: Amor de Deus",
    },
    {
      id: "2",
      name: "Ensaio - 27/01",
      event: "Ensaio Banda",
      date: "2024-01-27",
      songs: [
        "Reckless Love",
        "Goodness of God",
        "Great Are You Lord",
      ],
      createdBy: "João Silva",
      notes: null,
    },
    {
      id: "3",
      name: "Conferência de Jovens",
      event: "Conferência de Jovens",
      date: "2024-02-10",
      songs: [
        "Build My Life",
        "King of Kings",
        "Living Hope",
        "The Blessing",
        "Graves into Gardens",
      ],
      createdBy: "Maria Costa",
      notes: "Mix energético + momento de ministração",
    },
  ];

  const filteredSetlists = setlists.filter((setlist) =>
    setlist.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    setlist.event.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
          <h1 className="text-2xl font-bold text-card-foreground flex items-center gap-2">
            <Music className="w-7 h-7 text-primary" />
            Setlists
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Gerencie as escalas musicais dos cultos e eventos
          </p>
        </div>
        <Button data-testid="button-add-setlist">
          <Plus className="w-4 h-4 mr-2" />
          Novo Setlist
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Buscar setlists..."
          className="pl-9"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          data-testid="input-search-setlist"
        />
      </div>

      {/* Setlists List */}
      <div className="space-y-4">
        {filteredSetlists.map((setlist) => (
          <Card key={setlist.id} className="hover-elevate" data-testid={`setlist-card-${setlist.id}`}>
            <CardHeader className="flex flex-row items-start justify-between gap-4 pb-4">
              <div className="flex-1 min-w-0">
                <CardTitle className="text-lg flex items-center gap-2 flex-wrap">
                  {setlist.name}
                  <Badge variant="outline" className="font-normal">
                    {setlist.songs.length} músicas
                  </Badge>
                </CardTitle>
                <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground flex-wrap">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4" />
                    {formatDate(setlist.date)}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Users className="w-4 h-4" />
                    {setlist.createdBy}
                  </span>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="ghost" size="icon" data-testid={`button-edit-setlist-${setlist.id}`}>
                  <Edit className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-destructive hover:text-destructive"
                  data-testid={`button-delete-setlist-${setlist.id}`}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-2">
                  Músicas:
                </p>
                <ol className="space-y-1.5">
                  {setlist.songs.map((song, index) => (
                    <li
                      key={index}
                      className="flex items-center gap-3 text-sm p-2 rounded-md bg-muted/50"
                    >
                      <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-semibold flex-shrink-0">
                        {index + 1}
                      </span>
                      <span className="flex-1">{song}</span>
                    </li>
                  ))}
                </ol>
              </div>
              {setlist.notes && (
                <div className="pt-3 border-t">
                  <p className="text-sm font-medium text-muted-foreground mb-1">
                    Observações:
                  </p>
                  <p className="text-sm text-card-foreground">{setlist.notes}</p>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredSetlists.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Music className="w-12 h-12 text-muted-foreground mb-4" />
            <p className="text-lg font-medium text-card-foreground">
              Nenhum setlist encontrado
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Tente ajustar sua busca ou criar um novo setlist
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
