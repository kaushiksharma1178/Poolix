export type Member = {
  id: string;
  name: string;
};

export type Contribution = {
  id: string;
  memberId: string;
  amount: number;
  note: string;
  date: string; // ISO string
};

export type Expense = {
  id: string;
  title: string;
  amount: number;
  paidBy: string; // memberId
  splitAmong: string[]; // memberIds — equal split
  deductFromPool: boolean;
  category: string;
  date: string;
};

export type Group = {
  id: string;
  name: string;
  emoji: string;
  members: Member[];
  contributions: Contribution[];
  expenses: Expense[];
  createdAt: string;
};

export type PoolixState = {
  groups: Group[];
  currentUserId: string;
};
