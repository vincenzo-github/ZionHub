import { Package, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface InventoryItem {
  id: string;
  name: string;
  quantity: number;
  minQuantity: number;
  icon?: React.ReactNode;
}

interface InventoryWidgetProps {
  items: InventoryItem[];
}

export function InventoryWidget({ items }: InventoryWidgetProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-4 pb-4">
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <Package className="w-5 h-5" />
          Inventário
        </CardTitle>
        <button
          className="text-sm text-primary hover:underline"
          data-testid="link-inventory-view-all"
        >
          Ver Todos
        </button>
      </CardHeader>
      <CardContent className="space-y-3">
        {items.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-4">
            Nenhum item com estoque baixo
          </p>
        ) : (
          items.map((item) => {
            const isLow = item.quantity <= item.minQuantity;
            const daysRemaining = Math.max(0, Math.floor((item.quantity / item.minQuantity) * 7));

            return (
              <div
                key={item.id}
                className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover-elevate"
                data-testid={`inventory-item-${item.id}`}
              >
                <div className={`
                  p-2 rounded-md
                  ${isLow ? 'bg-destructive/10 text-destructive' : 'bg-primary/10 text-primary'}
                `}>
                  {item.icon || <AlertCircle className="w-5 h-5" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-card-foreground">{item.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {daysRemaining} dias restantes
                  </p>
                </div>
                <Badge
                  variant={isLow ? "destructive" : "secondary"}
                  className="flex-shrink-0"
                >
                  {item.quantity}
                </Badge>
              </div>
            );
          })
        )}
      </CardContent>
    </Card>
  );
}
