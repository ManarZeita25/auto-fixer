import { LayoutDashboard } from "lucide-react";
import { SidebarMenuItem, SidebarMenuButton } from "@/components/ui/sidebar";
import { useTranslation } from "@/i18n/hooks/useTranslation";
import type { SidebarSectionProps } from "./types";
import { cn } from "@/lib/utils";
import { ACTIVE_MENU_CLASS } from "./constants";
export function DashboardItem({
  isActive,
  hasPage,
  navigate,
}: SidebarSectionProps) {
  const { t } = useTranslation();
  if (!hasPage("wh_dashboard")) return null;
  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        className={cn(isActive("/dashboard") && ACTIVE_MENU_CLASS)}
        onClick={() => navigate("/dashboard")}
      >
        <LayoutDashboard size={18} />
        {t("dashboard")}
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}
