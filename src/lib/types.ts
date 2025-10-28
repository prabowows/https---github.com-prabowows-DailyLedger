export type Transaction = {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: 'income' | 'expense';
  category: Category;
  accountId: string;
  status: 'pending' | 'completed' | 'failed';
};

export type Category = 
  | 'Food & Drink' 
  | 'Transportation' 
  | 'Shopping' 
  | 'Bills & Utilities' 
  | 'Entertainment' 
  | 'Health & Wellness'
  | 'Income'
  | 'Other';

export const categories: Category[] = [
  'Food & Drink',
  'Transportation',
  'Shopping',
  'Bills & Utilities',
  'Entertainment',
  'Health & Wellness',
  'Income',
  'Other',
];

export type Account = {
  id: string;
  name: string;
  type: 'Checking' | 'Savings' | 'Credit Card';
};
