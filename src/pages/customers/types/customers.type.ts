export type Customer = {
  id: number;
  name: string;
  email: string;
  countryCode: string;
  phone: string;
  image: string | null;
  code: string;
  gender: number;
  address: string;
  addressAr: string | null;
  addressEn: string | null;
  accountNumber: string;
  commercialRecord: string;
  commercialRecordImage: string | null;
  vatcr: string | null;
  vatcrImage: string | null;
  organizationName: string;
  verified: boolean;
  isProfileCompleted: boolean;
  city: string | null;
  nationalAddress: string | null;
  areaName: string;
  areaId: number;
};

export type CustomersResponse = {
  data: Customer[];
  pageIndex: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
};
