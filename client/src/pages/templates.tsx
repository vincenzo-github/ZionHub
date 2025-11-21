import { Plus, Search, FileText, Copy, Edit, Trash2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function TemplatesPage() {
  const [searchQuery, setSearchQuery] = useState("");

  // Mock data
  const templates = [
    {
      id: "1",
      name: "Programa de Culto",
      type: "CULTO",
      description: "Template padrão para programação de cultos",
      ministry: "Louvor",
      usageCount: 45,
    },
    {
      id: "2",
      name: "Ensaio da Banda",
      type: "ENSAIO",
      description: "Roteiro para ensaios da banda de louvor",
      ministry: "Louvor",
      usageCount: 28,
    },
    {
      id: "3",
      name: "Evento Jovens",
      type: "EVENTO",
      description: "Estrutura para eventos do ministério jovem",
      ministry: "Jovens",
      usageCount: 12,
    },
    {
      id: "4",
      name: "Aula Infantil",
      type: "AULA",
      description: "Plano de aula para crianças",
      ministry: "Infantil",
      usageCount: 67,
    },
  ];

  const filteredTemplates = templates.filter((template) =>
    template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    template.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const typeColors: Record<string, string> = {
    CULTO: "default",
    ENSAIO: "secondary",
    EVENTO: "outline",
    AULA: "outline",
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-card-foreground">Templates</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Crie e gerencie modelos reutilizáveis para eventos e atividades
          </p>
        </div>
        <Button data-testid="button-add-template">
          <Plus className="w-4 h-4 mr-2" />
          Novo Template
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Buscar templates..."
          className="pl-9"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          data-testid="input-search-template"
        />
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredTemplates.map((template) => (
          <Card key={template.id} className="hover-elevate" data-testid={`template-card-${template.id}`}>
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-3 flex-1 min-w-0">
                  <div className="p-2.5 rounded-lg bg-primary/10 flex-shrink-0">
                    <FileText className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <CardTitle className="text-base truncate">{template.name}</CardTitle>
                    <CardDescription className="text-xs mt-1 truncate">
                      {template.description}
                    </CardDescription>
                  </div>
                </div>
                <Badge variant={typeColors[template.type] as any}>
                  {template.type}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Ministério</span>
                <span className="font-medium">{template.ministry}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Usos</span>
                <span className="font-medium">{template.usageCount}x</span>
              </div>
              <div className="flex gap-2 pt-2 border-t">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  data-testid={`button-copy-template-${template.id}`}
                >
                  <Copy className="w-4 h-4 mr-1" />
                  Copiar
                </Button>
                <Button variant="ghost" size="icon" data-testid={`button-edit-template-${template.id}`}>
                  <Edit className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-destructive hover:text-destructive"
                  data-testid={`button-delete-template-${template.id}`}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredTemplates.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <FileText className="w-12 h-12 text-muted-foreground mb-4" />
            <p className="text-lg font-medium text-card-foreground">
              Nenhum template encontrado
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Tente ajustar sua busca ou criar um novo template
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
