import { useState } from "react";
import { FileBarChart, ChevronDown, ChevronUp, Wallet } from "lucide-react";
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

const reportItems: {
  labelKey: TranslationKey;
  path: string;
  icon: React.ReactNode;
}[] = [
  {
    labelKey: "customerBalance",
    path: "/reports/customer-balance",
    icon: <Wallet size={16} />,
  },
  {
    labelKey: "companyInvoicesSummary",
    path: "/reports/company-invoices-summary",
    icon: <FileBarChart size={16} />,
  },
];

export function ReportsSection({
  hasPage,
  isActive,
  navigate,
}: SidebarSectionProps) {
  const [open, setOpen] = useState(true);
  const { t } = useTranslation();
  if (!hasPage("wh_reports")) return null;

  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <SidebarMenuItem>
        <CollapsibleTrigger asChild>
          <SidebarMenuButton className="font-semibold">
            <FileBarChart size={18} />
            <span>{t("reports")}</span>
            {open ? (
              <ChevronUp size={16} className="ms-auto" />
            ) : (
              <ChevronDown size={16} className="ms-auto" />
            )}
          </SidebarMenuButton>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <SidebarMenuSub>
            {reportItems.map((item) => (
              <SidebarMenuSubItem key={item.path}>
                <SidebarMenuSubButton
                  isActive={isActive(item.path)}
                  onClick={() => navigate(item.path)}
                >
                  {item.icon}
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
