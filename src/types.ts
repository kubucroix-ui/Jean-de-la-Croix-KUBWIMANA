export type PaymentMethod = 'Credit' | 'Cash' | 'Transfer';

export interface SaleTransaction {
  id: string;
  dateTime: string;
  transactionId: string;
  products: {
    name: string;
    quantity: number;
  }[];
  paymentMethod: PaymentMethod;
  totalAmount: number;
}
