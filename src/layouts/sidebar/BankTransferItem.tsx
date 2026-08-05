import { ArrowLeftRight } from "lucide-react";
import { SidebarMenuItem, SidebarMenuButton } from "@/components/ui/sidebar";
import type { SidebarSectionProps } from "./types";
import { useTranslation } from "@/i18n/hooks/useTranslation";
import { cn } from "@/lib/utils";
import { ACTIVE_MENU_CLASS } from "./constants";
export function BankTransferItem({
  hasPage,
  isActive,
  navigate,
}: SidebarSectionProps) {
  const { t } = useTranslation();

  if (!hasPage("wh_bank_transfer")) return null;

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        className={cn(isActive("/bank-transfer") && ACTIVE_MENU_CLASS)}
        onClick={() => navigate("/bank-transfer")}
      >
        <ArrowLeftRight size={18} />
        {t("bankTransfer")}
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}
