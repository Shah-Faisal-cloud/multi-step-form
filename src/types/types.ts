export interface FormValues {
  name: string;
  email: string;
  phone: string;
  billingPeriod: 'monthly' | 'yearly';
  plan: 'arcade' | 'advanced' | 'pro';
  addOns: string[];
}

export interface ErrorValues {
  name: string;
  email: string;
  phone: string;
}