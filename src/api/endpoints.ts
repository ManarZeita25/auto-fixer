// endpoints.ts
export const endPoints = {
  getNotificationsList: `api/warehouse/hub/notifications`,

  auth: {
    login: "api/kabreet/identity/login",
  },
  permissions: {
    getUserPermissions: "api/kabreet/hub/permissions/users/{0}",
    getUserGroups: "api/kabreet/hub/permissions/users/{0}/groups",
  },
  category: {
    getAll: "api/warehouse/admin/categories",
    addNew: "api/warehouse/admin/categories",
    categoryList: "api/warehouse/admin/categories/list",
  },

  voucher: {
    getVoucherList: "api/warehouse/hub/voucher",
    createVoucher: "api/warehouse/hub/voucher",
  },

  measurementUnit: {
    getAll: "api/warehouse/admin/measurementUnit",
    addNew: "api/warehouse/admin/measurementUnit",
    measurementCodeList: "api/warehouse/admin/MeasurementCode/list",
  },

  manufacturer: {
    getAll: "api/warehouse/admin/manufacturerCompany",
    addNew: "api/warehouse/Admin/ManufacturerCompany",
    manufacturerCompanyList: "api/warehouse/Admin/ManufacturerCompany/list",
  },

  customer: {
    getAll: "api/warehouse/admin/customer",
  },

  inventory: {
    getAll: "api/warehouse/Admin/InventoryItem",
    getById: "api/warehouse/admin/InventoryItem/{0}",
    addNew: "api/warehouse/Admin/InventoryItem",
    updateById: "api/warehouse/admin/InventoryItem/{0}",
  },

  supplier: {
    supplierList: "api/warehouse/admin/supplier/list",
  },
  country: {
    getAll: "api/warehouse/country",
  },
  order: {
    getAll: "api/warehouse/hub/order",
    getById: "api/warehouse/hub/order/{0}",
  },
  invoice: {
    getInvoiceUrl: "api/warehouse/hub/invoices/{0}",
    sendInvoice: "warehouse/order/invoice/whatsapp",
  },
  distributionRequest: {
    add: "warehouse/admin/distribution-request",
    getAll: "warehouse/admin/distribution-request",
    getById: "warehouse/admin/distribution-request/{0}",
    updateById: "warehouse/admin/distribution-request/{0}",
    approveRequest: "warehouse/admin/distribution-request/approve/{0}",
    assignRequest: "warehouse/admin/distribution-request/assign/{0}",
    deleteRequest: "warehouse/admin/distribution-request/{0}",
  },
};
