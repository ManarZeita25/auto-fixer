import { useLocation, useNavigate } from "react-router-dom";
import Logo from "@/assets/loginlogo-dark.png";
import { usePermissions } from "@/permissions/hooks/usePermissions";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarGroup,
} from "@/components/ui/sidebar";
import { useLanguageStore } from "@/i18n/store/Languagestore";
import { DashboardItem } from "./DashboardItem";
import { BankTransferItem } from "./BankTransferItem";
import { InboundSection } from "./InboundSection";
import { WarehouseSection } from "./WarehouseSection";
import { InventorySection } from "./InventorySection";
import { TransactionsSection } from "./TransactionsSection";
import { ReportsSection } from "./ReportsSection";

export default function AppSidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;
  const { hasPage } = usePermissions();
  const isRTL = useLanguageStore((s) => s.isRTL());

  const sectionProps = { hasPage, isActive, navigate };

  return (
    <Sidebar side={isRTL ? "right" : "left"} dir={isRTL ? "rtl" : "ltr"}>
      <SidebarHeader className="h-16 flex items-center px-4">
        <img src={Logo} alt="Logo" className="h-20 object-contain" />
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            <DashboardItem {...sectionProps} />
            <BankTransferItem {...sectionProps} />
            <InboundSection {...sectionProps} />
            <WarehouseSection {...sectionProps} />
            <InventorySection {...sectionProps} />
            <TransactionsSection {...sectionProps} />
            <ReportsSection {...sectionProps} />
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
