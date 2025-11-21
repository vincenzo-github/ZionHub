import { useState } from "react";
import { ChevronDown, Crown, Shield, Star, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuthStore } from "@/lib/auth-store";
import type { Role } from "@shared/schema";

const roleIcons: Record<Role, typeof Crown> = {
  SUPER_ADMIN: Crown,
  ADMIN: Shield,
  LEADER: Star,
  VOLUNTEER: User,
};

const roleLabels: Record<Role, string> = {
  SUPER_ADMIN: "Super Admin",
  ADMIN: "Administrador",
  LEADER: "Líder",
  VOLUNTEER: "Voluntário",
};

export function RoleSwitcher() {
  const { user, setActiveRole } = useAuthStore();

  if (!user || user.roles.length <= 1) return null;

  const ActiveIcon = roleIcons[user.active_role];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className="gap-2"
          data-testid="button-role-switcher"
        >
          <ActiveIcon className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium">{roleLabels[user.active_role]}</span>
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel className="text-xs text-muted-foreground">
          Alternar visualização
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {user.roles.map((role) => {
          const Icon = roleIcons[role];
          const isActive = role === user.active_role;

          return (
            <DropdownMenuItem
              key={role}
              onClick={() => setActiveRole(role)}
              className={isActive ? "bg-accent" : ""}
              data-testid={`role-option-${role.toLowerCase()}`}
            >
              <Icon className="w-4 h-4 mr-2" />
              {roleLabels[role]}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
