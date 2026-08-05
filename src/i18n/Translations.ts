export const translations = {
  en: {
    dashboard: "Dashboard",
    bankTransfer: "Bank Transfer",

    // Inbound
    inboundItems: "Inbound Items",
    inboundInvoices: "Inbound Invoices",

    // Warehouse
    warehouseManagement: "Warehouse Management",
    banners: "Banners",
    vouchers: "Vouchers",
    category: "Category",
    measurementUnits: "Measurement Units",
    manufacturerCompany: "Manufacturer Company",
    customers: "Customers",
    cashback: "Cashback",

    // Inventory
    inventory: "Inventory",
    inventoryManagement: "Management",
    inventoryPricing: "Inventory Pricing",
    warehouseInventory: "Warehouse Inventory",
    stocktake: "Stocktake",

    // Transactions
    transactions: "Transactions",
    quotations: "Quotations",
    orders: "Orders",
    invoices: "Invoices",
    stockTransferRequests: "Stock Transfer Requests",

    // Reports
    reports: "Reports",
    customerBalance: "Customer Balance",
    companyInvoicesSummary: "Company Invoices Summary",

    // General
    noNotifications: "No notifications",
    english: "English",
    arabic: "Arabic",
    admin: "Admin",
    profile: "Profile",
    logout: "Logout",
  },
  ar: {
    dashboard: "الرئيسية",
    bankTransfer: "تحويل بنكي",

    // Inbound
    inboundItems: "عناصر الوارد",
    inboundInvoices: "فواتير الوارد",

    // Warehouse
    warehouseManagement: "إدارة المخزن",
    banners: "البانرات",
    vouchers: "القسائم",
    category: "التصنيفات",
    measurementUnits: "وحدات القياس",
    manufacturerCompany: "الشركة المصنعة",
    customers: "العملاء",
    cashback: "الكاش باك",

    // Inventory
    inventory: "المخزون",
    inventoryManagement: "الإدارة",
    inventoryPricing: "تسعير المخزون",
    warehouseInventory: "مخزون المستودع",
    stocktake: "جرد المخزون",

    // Transactions
    transactions: "المعاملات",
    quotations: "عروض الأسعار",
    orders: "الطلبات",
    invoices: "الفواتير",
    stockTransferRequests: "طلبات نقل المخزون",

    // Reports
    reports: "التقارير",
    customerBalance: "رصيد العميل",
    companyInvoicesSummary: "ملخص فواتير الشركة",

    // General
    noNotifications: "لا توجد إشعارات",
    english: "الإنجليزية",
    arabic: "العربية",
    admin: "المشرف",
    profile: "الملف الشخصي",
    logout: "تسجيل الخروج",
  },
};

export type TranslationKey = keyof typeof translations.en;

export type Language = "en" | "ar";

export type LanguageStore = {
  language: Language;
  setLanguage: (lang: Language) => void;
  isRTL: () => boolean;
  //ar  true
  //en false
};
