import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "./routes/ProtectedRoute";
import LoginPage from "./auth/pages/LoginPage";
import Dashboard from "./pages/dashboard/Dashboard";
import MainLayout from "./layouts/MainLayout";
import { Inbound } from "./pages/Inbound-Invoices/Inbound";
import { BankTransfer } from "./pages/Bank-Transfer/BankTransfer";
import { AddInbound } from "./pages/Inbound-Invoices/components/AddInbound";
import { DistributeInboundInvoice } from "./pages/Inbound-Invoices/components/DistributeInboundInvoice";
import { Inventory } from "./pages/inventory/Inventory";
import { InventoryItemForm } from "./pages/inventory/components/InventoryItemForm";
import { InventoryPricing } from "./pages/inventory/components/InventoryPricing";
import { ItemPricingPage } from "./pages/inventory/components/ItemPricingPage";
import { WarehouseInventory } from "./pages/inventory/components/WarehouseInventory";
import { Stocktake } from "./pages/inventory/components/Stocktake";
import { RequestList } from "./pages/transactions/components/RequestList";
import { RequestDetail } from "./pages/transactions/components/RequestDetails";
import InvoicesList from "./pages/transactions/components/InvoicesList";
import InvoicesDetails from "./pages/transactions/components/InvoicesDetails";
import { Toaster } from "@/components/ui/sonner";
import { useEffect } from "react";
import { useAuthStore } from "./auth/store/authStore";
import { CustomerBalance } from "./pages/reports/pages/CustomerBalance";
import { CompanyReport } from "./pages/reports/pages/CompanyReport";
import Orders from "./pages/transactions/components/Orders";
import { Category } from "./pages/category/pages/Category";
import { AddCategory } from "./pages/category/pages/AddCategory";
import { Vouchers } from "./pages/Vouchers/pages/Vouchers";
import { AddVoucher } from "./pages/Vouchers/pages/AddVoucher";
import { MeasurementUnits } from "./pages/MeasurementUnit/pages/MeasurementUnits";
import { ManufacturerCompany } from "./pages/Manufacturer-Company/pages/ManufacturerCompany";
import { AddManufacturerCompany } from "./pages/Manufacturer-Company/pages/AddManufacturerCompany";
import { Customer } from "./pages/customers/Customer";
export default function App() {
  const init = useAuthStore((state) => state.init);

  useEffect(() => {
    init();
  }, [init]);

  return (
    <>
      <Toaster richColors position="top-right" />
      <BrowserRouter>
        <Routes>
          {/* Public Route */}
          <Route path="/login" element={<LoginPage />} />

          {/* Protected Routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<MainLayout />}>
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="bank-transfer" element={<BankTransfer />} />

              {/* inbound */}
              <Route path="inbound-invoices">
                <Route index element={<Inbound />} />
                <Route path="add" element={<AddInbound />} />
              </Route>
              <Route
                path="distribute-inbound-invoices/:id"
                element={<DistributeInboundInvoice />}
              />

              <Route path="vouchers">
                <Route index element={<Vouchers />} />
                <Route path="add" element={<AddVoucher />} />
              </Route>

              <Route path="category">
                <Route index element={<Category />} />
                <Route path="add" element={<AddCategory />} />
              </Route>

              <Route path="measurement-units">
                <Route index element={<MeasurementUnits />} />
              </Route>

              <Route path="manufacturer-company">
                <Route index element={<ManufacturerCompany />} />
                <Route path="add" element={<AddManufacturerCompany />} />
              </Route>

              <Route path="customers" element={<Customer />} />

              {/* inventory */}
              <Route path="inventory">
                <Route index element={<Inventory />} />
                <Route path="add" element={<InventoryItemForm />} />
                <Route path=":id" element={<InventoryItemForm />} />
              </Route>
              <Route path="inventory-pricing">
                <Route index element={<InventoryPricing />} />
                <Route path=":id" element={<ItemPricingPage />} />
              </Route>
              <Route
                path="warehouse-inventory"
                element={<WarehouseInventory />}
              />
              <Route path="stocktake" element={<Stocktake />} />

              {/* transactions */}
              <Route path="orders" element={<Orders />} />
              <Route path="invoices">
                <Route index element={<InvoicesList />} />
                <Route path=":id" element={<InvoicesDetails />} />
              </Route>
              <Route path="stock-transfer-requests">
                <Route index element={<RequestList />} />
                <Route path=":id" element={<RequestDetail />} />
              </Route>

              {/* reports */}
              <Route
                path="reports/customer-balance"
                element={<CustomerBalance />}
              />
              <Route
                path="reports/company-invoices-summary"
                element={<CompanyReport />}
              />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}
