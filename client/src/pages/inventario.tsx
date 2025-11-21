import { useState } from "react";
import { Plus, Search, Package, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

export default function InventarioPage() {
  const [searchQuery, setSearchQuery] = useState("");

  // Mock data
  const inventory = [
    {
      id: "1",
      name: "Microfones Shure SM58",
      category: "EQUIPAMENTO",
      quantity: 8,
      minQuantity: 5,
      ministry: "Louvor",
    },
    {
      id: "2",
      name: "Cabos P10",
      category: "EQUIPAMENTO",
      quantity: 3,
      minQuantity: 10,
      ministry: "Louvor",
    },
    {
      id: "3",
      name: "Bíblias Infantis",
      category: "MATERIAL",
      quantity: 45,
      minQuantity: 30,
      ministry: "Infantil",
    },
    {
      id: "4",
      name: "Camisetas de Equipe (M)",
      category: "UNIFORME",
      quantity: 5,
      minQuantity: 15,
      ministry: null,
    },
    {
      id: "5",
      name: "Projetores",
      category: "EQUIPAMENTO",
      quantity: 2,
      minQuantity: 2,
      ministry: "Mídia",
    },
  ];

  const categoryLabels: Record<string, string> = {
    EQUIPAMENTO: "Equipamento",
    MATERIAL: "Material",
    UNIFORME: "Uniforme",
    OUTRO: "Outro",
  };

  const filteredInventory = inventory.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStockStatus = (quantity: number, minQuantity: number) => {
    const percentage = (quantity / minQuantity) * 100;
    if (percentage <= 50) return { label: "Crítico", variant: "destructive" as const };
    if (percentage <= 100) return { label: "Baixo", variant: "secondary" as const };
    return { label: "Normal", variant: "default" as const };
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-card-foreground">Inventário</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Controle o estoque de equipamentos e materiais
          </p>
        </div>
        <Button data-testid="button-add-inventory">
          <Plus className="w-4 h-4 mr-2" />
          Novo Item
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Buscar itens..."
          className="pl-9"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          data-testid="input-search-inventory"
        />
      </div>

      {/* Inventory Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredInventory.map((item) => {
          const stockStatus = getStockStatus(item.quantity, item.minQuantity);
          const stockPercentage = Math.min(
            (item.quantity / item.minQuantity) * 100,
            100
          );
          const isLow = item.quantity <= item.minQuantity;

          return (
            <Card
              key={item.id}
              className={`hover-elevate ${isLow ? 'border-destructive/50' : ''}`}
              data-testid={`inventory-item-${item.id}`}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    <div className={`
                      p-2.5 rounded-lg flex-shrink-0
                      ${isLow ? 'bg-destructive/10' : 'bg-primary/10'}
                    `}>
                      <Package className={`w-5 h-5 ${isLow ? 'text-destructive' : 'text-primary'}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <CardTitle className="text-base truncate">
                        {item.name}
                      </CardTitle>
                      <p className="text-xs text-muted-foreground mt-1">
                        {categoryLabels[item.category]}
                      </p>
                    </div>
                  </div>
                  <Badge variant={stockStatus.variant}>
                    {stockStatus.label}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {item.ministry && (
                  <p className="text-sm text-muted-foreground">
                    Ministério: {item.ministry}
                  </p>
                )}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Quantidade</span>
                    <span className="font-semibold">
                      {item.quantity} / {item.minQuantity}
                    </span>
                  </div>
                  <Progress
                    value={stockPercentage}
                    className="h-2"
                  />
                </div>
                {isLow && (
                  <div className="flex items-center gap-2 text-xs text-destructive bg-destructive/10 px-3 py-2 rounded-md">
                    <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                    <span>Estoque abaixo do mínimo</span>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredInventory.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Package className="w-12 h-12 text-muted-foreground mb-4" />
            <p className="text-lg font-medium text-card-foreground">
              Nenhum item encontrado
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Tente ajustar sua busca ou adicionar um novo item
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
