import { useState } from "react";
import { ClipboardList, ChevronDown, ChevronUp } from "lucide-react";
import {
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { useTranslation } from "@/i18n/hooks/useTranslation";
import type { SidebarSectionProps } from "./types";
import { cn } from "@/lib/utils";
import { ACTIVE_MENU_CLASS } from "./constants";
export function InboundSection({
  hasPage,
  isActive,
  navigate,
}: SidebarSectionProps) {
  const [open, setOpen] = useState(true);
  const { t } = useTranslation();
  if (!hasPage("wh_inbound")) return null;

  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <SidebarMenuItem>
        <CollapsibleTrigger asChild>
          <SidebarMenuButton className="font-semibold">
            <ClipboardList size={18} />
            <span>{t("inboundItems")}</span>
            {open ? (
              <ChevronUp size={16} className="ms-auto" />
            ) : (
              <ChevronDown size={16} className="ms-auto" />
            )}
          </SidebarMenuButton>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <SidebarMenuSub>
            <SidebarMenuSubItem>
              <SidebarMenuSubButton
                className={cn(
                  isActive("/inbound-invoices") && ACTIVE_MENU_CLASS,
                )}
                onClick={() => navigate("/inbound-invoices")}
              >
                <ClipboardList size={16} />
                {t("inboundInvoices")}
              </SidebarMenuSubButton>
            </SidebarMenuSubItem>
          </SidebarMenuSub>
        </CollapsibleContent>
      </SidebarMenuItem>
    </Collapsible>
  );
}
