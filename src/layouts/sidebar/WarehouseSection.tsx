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
import type { SidebarSectionProps, SidebarSubItem } from "./types";
import { cn } from "@/lib/utils";
import { ACTIVE_MENU_CLASS } from "./constants";
const warehouseItems: SidebarSubItem[] = [
  { labelKey: "vouchers", path: "/vouchers", pageKey: "wh_vouchers" },
  { labelKey: "category", path: "/category", pageKey: "wh_category" },
  {
    labelKey: "measurementUnits",
    path: "/measurement-units",
    pageKey: "wh_measurement_unit",
  },
  {
    labelKey: "manufacturerCompany",
    path: "/manufacturer-company",
    pageKey: "wh_manufacturer_company",
  },
  { labelKey: "customers", path: "/customers", pageKey: "wh_customers" },
];

export function WarehouseSection({
  hasPage,
  isActive,
  navigate,
}: SidebarSectionProps) {
  const [open, setOpen] = useState(true);
  const { t } = useTranslation();
  const hasAnyAccess = warehouseItems.some((item) => hasPage(item.pageKey));
  if (!hasAnyAccess) return null;
  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <SidebarMenuItem className={!hasPage("wh_inventory") ? "hidden" : ""}>
        <CollapsibleTrigger asChild>
          <SidebarMenuButton className="font-semibold">
            <ClipboardList size={18} />
            <span>{t("warehouseManagement")}</span>
            {open ? (
              <ChevronUp size={16} className="ms-auto" />
            ) : (
              <ChevronDown size={16} className="ms-auto" />
            )}
          </SidebarMenuButton>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <SidebarMenuSub>
            {warehouseItems.map((item) => (
              <SidebarMenuSubItem key={item.path}>
                <SidebarMenuSubButton
                  className={cn(isActive(item.path) && ACTIVE_MENU_CLASS)}
                  onClick={() => navigate(item.path)}
                >
                  <ClipboardList size={16} />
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
