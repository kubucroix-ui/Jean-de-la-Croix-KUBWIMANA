import { SaleTransaction } from './types';

export const MOCK_SALES: SaleTransaction[] = [
  {
    id: '1',
    dateTime: 'Oct 24, 14:30',
    transactionId: 'TXN-8921-A',
    products: [{ name: 'Vintage Denim Jacket', quantity: 1 }],
    paymentMethod: 'Credit',
    totalAmount: 125.00,
  },
  {
    id: '2',
    dateTime: 'Oct 24, 11:15',
    transactionId: 'TXN-8920-B',
    products: [{ name: 'Silk Scarf - Floral', quantity: 2 }],
    paymentMethod: 'Cash',
    totalAmount: 48.00,
  },
  {
    id: '3',
    dateTime: 'Oct 23, 16:45',
    transactionId: 'TXN-8919-C',
    products: [
      { name: 'Leather Tote Bag', quantity: 1 },
      { name: 'Inner Pouch', quantity: 1 }
    ],
    paymentMethod: 'Credit',
    totalAmount: 210.50,
  },
  {
    id: '4',
    dateTime: 'Oct 23, 09:30',
    transactionId: 'TXN-8918-A',
    products: [{ name: 'Silver Hoop Earrings', quantity: 1 }],
    paymentMethod: 'Transfer',
    totalAmount: 35.00,
  },
  {
    id: '5',
    dateTime: 'Oct 22, 13:20',
    transactionId: 'TXN-8917-D',
    products: [{ name: 'Wool Blend Sweater', quantity: 3 }],
    paymentMethod: 'Credit',
    totalAmount: 180.00,
  },
];
