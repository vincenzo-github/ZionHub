# ZionHub - Sistema de Gestão para Igrejas

## 🎯 Visão Geral

ZionHub é um sistema completo de gestão para igrejas que oferece ferramentas poderosas para administrar ministérios, eventos, voluntários, inventário e engajamento através de gamificação.

## 🚀 Funcionalidades Principais

### 1. Autenticação e Controle de Acesso
- Login seguro com JWT
- Múltiplos papéis de usuário: Super Admin, Admin, Líder, Voluntário
- Sistema de alternância de papéis (Role Switcher)
- Proteção de rotas baseada em autenticação

### 2. Dashboard Interativo
- Cards estatísticos: Total de Ministérios, Eventos, Líderes, Voluntários
- Widget de Gamificação com ranking de usuários
- Calendário de Eventos com navegação mensal
- Widget de Inventário com alertas de estoque baixo

### 3. Gestão de Ministérios
- CRUD completo de ministérios
- Cores personalizadas para cada ministério
- Associação de líderes e voluntários
- Visualização de próximos eventos

### 4. Gestão de Eventos
- Criação e gerenciamento de eventos
- Tipos: Culto, Ensaio, Evento Especial, Reunião
- Status: Planejado, Confirmado, Cancelado, Concluído
- Sistema de filtros e busca avançada

### 5. Voluntários
- Cadastro completo de voluntários
- Associação com ministérios
- Controle de posições e disponibilidade
- Status ativo/inativo

### 6. Inventário
- Controle de estoque de equipamentos e materiais
- Categorias: Equipamento, Material, Uniforme
- Alertas automáticos de estoque baixo
- Progresso visual de quantidade

### 7. Gamificação
- Sistema de pontos e níveis
- Ranking de usuários
- Conquistas e badges
- Engajamento visual com gradientes e animações

### 8. Templates
- Modelos reutilizáveis para eventos
- Templates para cultos, ensaios, aulas
- Contador de uso
- Sistema de cópia rápida

### 9. Setlists
- Gerenciamento de escalas musicais
- Lista ordenada de músicas
- Associação com eventos
- Observações e notas

## 🎨 Design System

### Cores
- **Primary (Turquesa)**: #5CC9C5 - Botões, destaques, elementos ativos
- **Accent (Bege)**: #E8DCC4 - Elementos secundários
- **Background**: #F5F7FA - Fundo principal
- **Card**: #FFFFFF - Cards e sidebar

### Tipografia
- **Fonte**: Inter (sans-serif)
- **Pesos**: 400 (regular), 500 (medium), 600 (semibold), 700 (bold)

### Componentes
- Sidebar com logo ZionHub e menu de navegação
- Header com perfil, notificações, theme toggle e role switcher
- Cards com hover effects e estados visuais
- Widgets interativos para dashboard
- Formulários com validação Zod + React Hook Form

## 🛠️ Stack Tecnológica

### Frontend
- **React 18** + TypeScript
- **Wouter** - Roteamento
- **Tailwind CSS** - Estilização
- **Shadcn UI** - Componentes
- **Lucide React** - Ícones
- **React Hook Form** + Zod - Formulários e validação
- **TanStack Query** - Gerenciamento de dados
- **Zustand** - Estado global (auth, theme)

### Backend
- **Express.js** - Servidor
- **In-Memory Storage** - Dados mockados (MemStorage)
- **Drizzle ORM** - Schema e tipos
- **JWT** - Autenticação (planejado para fase 2)
- **Bcrypt** - Hash de senhas (planejado para fase 2)

## 📁 Estrutura do Projeto

```
zionhub/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   ├── app-sidebar.tsx
│   │   │   │   ├── app-header.tsx
│   │   │   │   └── role-switcher.tsx
│   │   │   ├── dashboard/
│   │   │   │   ├── stat-card.tsx
│   │   │   │   ├── gamification-card.tsx
│   │   │   │   ├── calendar-widget.tsx
│   │   │   │   └── inventory-widget.tsx
│   │   │   ├── auth/
│   │   │   │   └── login-form.tsx
│   │   │   └── ui/ (Shadcn components)
│   │   ├── pages/
│   │   │   ├── login.tsx
│   │   │   ├── dashboard.tsx
│   │   │   ├── ministerios.tsx
│   │   │   ├── eventos.tsx
│   │   │   ├── templates.tsx
│   │   │   ├── setlist.tsx
│   │   │   ├── inventario.tsx
│   │   │   ├── voluntarios.tsx
│   │   │   └── gamificacao.tsx
│   │   ├── lib/
│   │   │   ├── auth-store.ts (Zustand)
│   │   │   ├── theme-store.ts (Zustand)
│   │   │   ├── queryClient.ts
│   │   │   └── utils.ts
│   │   ├── App.tsx
│   │   └── index.css
│   └── index.html
├── server/
│   ├── routes.ts
│   ├── storage.ts
│   └── app.ts
├── shared/
│   └── schema.ts
├── design_guidelines.md
└── replit.md
```

## 🔄 Status Atual - Fase 1 Completa

✅ **Schema & Frontend Completo**
- Todos os modelos de dados definidos
- Design system configurado
- Todos os componentes criados com qualidade visual excepcional
- Todas as 9 páginas implementadas
- Layout responsivo e interativo
- Dark mode implementado
- Gerenciamento de estado com Zustand

🔲 **Próxima Fase: Backend (Fase 2)**
- Implementar autenticação JWT real
- Criar todos os endpoints API
- Configurar storage em memória com dados mockados
- Adicionar validação com Zod

🔲 **Última Fase: Integration & Testing (Fase 3)**
- Conectar frontend aos endpoints
- Adicionar loading states e error handling
- Implementar React Query mutations
- Testes end-to-end

## 👥 Usuários de Teste (Para Fase 2)

```
Email: admin@igrejacomunidade.com
Senha: admin123
Papel: Super Admin (com acesso a Voluntário em Louvor)

Email: lider@igrejacomunidade.com
Senha: admin123
Papel: Líder em Louvor (com acesso a Voluntário em Mídia)

Email: voluntario@igrejacomunidade.com
Senha: admin123
Papel: Voluntário em Louvor
```

## 🎯 Próximos Passos

1. **Fase 2 - Backend**:
   - Implementar autenticação JWT com bcrypt
   - Criar rotas API para todos os módulos
   - Configurar middleware de autenticação
   - Adicionar dados mockados realistas

2. **Fase 3 - Integration**:
   - Conectar todas as páginas aos endpoints
   - Implementar mutations com React Query
   - Adicionar toasts de sucesso/erro
   - Skeleton screens para loading states
   - Testes end-to-end com Playwright

## 📝 Notas Técnicas

- **Proteção de Rotas**: Implementada com hook useAuthStore e componente ProtectedRoute
- **Persistência**: Auth state persiste no localStorage via Zustand persist middleware
- **Theme**: Dark/Light mode persiste e aplica classe 'dark' no documentElement
- **Icons**: Lucide React com tamanho padrão w-5 h-5 (menu) e w-6 h-6 (cards)
- **Spacing**: Consistente seguindo design guidelines (p-6, gap-4, gap-6)
- **Colors**: Turquesa (#5CC9C5) como primary, aplicado em botões, links ativos, badges
