export interface FormValues {
  name: string;
  email: string;
  phone: string;
  billingPeriod: string;
  plan: string;
  addOns: string[];
}

export interface ErrorValues {
  name: string;
  email: string;
  phone: string;
}