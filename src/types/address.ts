export type IAddressItem = {
  id?: string;
  name: string;
  email: string;
  company?: string;
  primary?: boolean;
  address: string;
  city: string;
  state?: string;
  zip_code: string;
  country: string;
  phone?: string;
  address_type?: string;
};
