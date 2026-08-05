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
import type { TranslationKey } from "@/i18n/Translations";
import type { SidebarSectionProps } from "./types";

const inventoryItems: { labelKey: TranslationKey; path: string }[] = [
  { labelKey: "inventoryManagement", path: "/inventory" },
  { labelKey: "inventoryPricing", path: "/inventory-pricing" },
  { labelKey: "warehouseInventory", path: "/warehouse-inventory" },
];

export function InventorySection({
  hasPage,
  isActive,
  navigate,
}: SidebarSectionProps) {
  const [open, setOpen] = useState(true);
  const { t } = useTranslation();
  if (!hasPage("wh_inventory")) return null;
  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <SidebarMenuItem className={!hasPage("wh_inventory") ? "hidden" : ""}>
        <CollapsibleTrigger asChild>
          <SidebarMenuButton className="font-semibold">
            <ClipboardList size={18} />
            <span>{t("inventory")}</span>
            {open ? (
              <ChevronUp size={16} className="ms-auto" />
            ) : (
              <ChevronDown size={16} className="ms-auto" />
            )}
          </SidebarMenuButton>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <SidebarMenuSub>
            {inventoryItems.map((item) => (
              <SidebarMenuSubItem key={item.path}>
                <SidebarMenuSubButton
                  isActive={isActive(item.path)}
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
