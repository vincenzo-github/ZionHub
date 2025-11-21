import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Plus, Edit, Trash2, Users, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertMinistrySchema, type Ministry } from "@shared/schema";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";

const formSchema = insertMinistrySchema.omit({ church_id: true });
type FormValues = z.infer<typeof formSchema>;

export default function MinisteriosPage() {
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingMinistry, setEditingMinistry] = useState<Ministry | null>(null);

  const { data: ministries = [], isLoading } = useQuery<Ministry[]>({
    queryKey: ['/api/ministries'],
  });

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      description: "",
      color: "#5CC9C5",
      leader_id: null,
    },
  });

  const createMutation = useMutation({
    mutationFn: (data: FormValues) => apiRequest('POST', '/api/ministries', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/ministries'] });
      toast({ title: "Ministério criado com sucesso!" });
      setIsDialogOpen(false);
      form.reset();
    },
    onError: (error: Error) => {
      toast({
        title: "Erro ao criar ministério",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<FormValues> }) =>
      apiRequest('PUT', `/api/ministries/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/ministries'] });
      toast({ title: "Ministério atualizado com sucesso!" });
      setIsDialogOpen(false);
      setEditingMinistry(null);
      form.reset();
    },
    onError: (error: Error) => {
      toast({
        title: "Erro ao atualizar ministério",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => apiRequest('DELETE', `/api/ministries/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/ministries'] });
      toast({ title: "Ministério excluído com sucesso!" });
    },
    onError: (error: Error) => {
      toast({
        title: "Erro ao excluir ministério",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleOpenDialog = (ministry?: Ministry) => {
    if (ministry) {
      setEditingMinistry(ministry);
      form.reset({
        name: ministry.name,
        description: ministry.description || "",
        color: ministry.color,
        leader_id: ministry.leader_id,
      });
    } else {
      setEditingMinistry(null);
      form.reset({
        name: "",
        description: "",
        color: "#5CC9C5",
        leader_id: null,
      });
    }
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setEditingMinistry(null);
    form.reset();
  };

  const onSubmit = (data: FormValues) => {
    if (editingMinistry) {
      updateMutation.mutate({ id: editingMinistry.id, data });
    } else {
      createMutation.mutate(data);
    }
  };

  const handleDelete = (id: string) => {
    if (confirm("Tem certeza que deseja excluir este ministério?")) {
      deleteMutation.mutate(id);
    }
  };

  const isPending = createMutation.isPending || updateMutation.isPending;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Ministérios</h1>
          <p className="text-muted-foreground">
            Gerencie os ministérios da sua igreja
          </p>
        </div>
        <Button onClick={() => handleOpenDialog()} data-testid="button-add-ministry">
          <Plus className="w-5 h-5 mr-2" />
          Novo Ministério
        </Button>
      </div>

      {/* Ministries Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map(i => (
            <Skeleton key={i} className="h-48 rounded-lg" />
          ))}
        </div>
      ) : ministries.length === 0 ? (
        <Card className="py-12">
          <CardContent className="flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
              <Users className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Nenhum ministério cadastrado</h3>
            <p className="text-muted-foreground mb-4 max-w-md">
              Comece criando seu primeiro ministério para organizar as atividades da sua igreja.
            </p>
            <Button onClick={() => handleOpenDialog()}>
              <Plus className="w-5 h-5 mr-2" />
              Criar Primeiro Ministério
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {ministries.map((ministry) => (
            <Card key={ministry.id} className="overflow-hidden hover-elevate" data-testid={`ministry-card-${ministry.id}`}>
              <div
                className="h-2"
                style={{ backgroundColor: ministry.color }}
              />
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span>{ministry.name}</span>
                  <Badge variant="secondary" className="ml-auto">
                    Ativo
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {ministry.description || "Sem descrição"}
                </p>
                <div className="flex gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>0 membros</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>0 eventos</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={() => handleOpenDialog(ministry)}
                  data-testid={`button-edit-ministry-${ministry.id}`}
                >
                  <Edit className="w-4 h-4 mr-2" />
                  Editar
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDelete(ministry.id)}
                  disabled={deleteMutation.isPending}
                  data-testid={`button-delete-ministry-${ministry.id}`}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      {/* Create/Edit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={handleCloseDialog}>
        <DialogContent data-testid="dialog-ministry-form">
          <DialogHeader>
            <DialogTitle>
              {editingMinistry ? "Editar Ministério" : "Novo Ministério"}
            </DialogTitle>
            <DialogDescription>
              {editingMinistry
                ? "Atualize as informações do ministério"
                : "Preencha as informações do novo ministério"}
            </DialogDescription>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nome</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Ex: Louvor, Mídia, Infantil"
                        data-testid="input-ministry-name"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Descrição</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Descreva a função e objetivos do ministério"
                        data-testid="input-ministry-description"
                        {...field}
                        value={field.value || ""}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="color"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Cor</FormLabel>
                    <FormControl>
                      <div className="flex gap-2 items-center">
                        <Input
                          type="color"
                          className="w-20 h-10"
                          data-testid="input-ministry-color"
                          {...field}
                        />
                        <Input
                          type="text"
                          placeholder="#5CC9C5"
                          className="flex-1"
                          {...field}
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleCloseDialog}
                  disabled={isPending}
                  data-testid="button-cancel-ministry"
                >
                  Cancelar
                </Button>
                <Button
                  type="submit"
                  disabled={isPending}
                  data-testid="button-save-ministry"
                >
                  {isPending ? "Salvando..." : editingMinistry ? "Atualizar" : "Criar"}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
