import { useState } from "react";
import { Receipt, ChevronDown, ChevronUp } from "lucide-react";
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
import type { SidebarSectionProps, SidebarSubItem } from "./types";

const transactionItems: SidebarSubItem[] = [
  { labelKey: "invoices", path: "/invoices", pageKey: "wh_inventory" },
  {
    labelKey: "stockTransferRequests",
    path: "/stock-transfer-requests",
    pageKey: "wh_transfer_request",
  },
];

export function TransactionsSection({
  hasPage,
  isActive,
  navigate,
}: SidebarSectionProps) {
  const [open, setOpen] = useState(true);
  const { t } = useTranslation();
  const hasAnyAccess = transactionItems.some((item) => hasPage(item.pageKey));
  if (!hasAnyAccess) return null;
  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <SidebarMenuItem>
        <CollapsibleTrigger asChild>
          <SidebarMenuButton className="font-semibold">
            <Receipt size={18} />
            <span>{t("transactions")}</span>
            {open ? (
              <ChevronUp size={16} className="ms-auto" />
            ) : (
              <ChevronDown size={16} className="ms-auto" />
            )}
          </SidebarMenuButton>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <SidebarMenuSub>
            {transactionItems.map((item) => (
              <SidebarMenuSubItem key={item.path}>
                <SidebarMenuSubButton
                  isActive={isActive(item.path)}
                  onClick={() => navigate(item.path)}
                >
                  <Receipt size={16} />
                  {t(item.labelKey)}
                </SidebarMenuSubButton>
              </SidebarMenuSubItem>
            ))}
          </SidebarMenuSub>
        </CollapsibleContent>
      </SidebarMenuItem>
    </Collapsible>
  );
}
