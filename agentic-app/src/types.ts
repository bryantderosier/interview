export type AccountType = 'checking' | 'savings';

export interface Account {
  id: string;
  name: string;
  type: AccountType;
  availableBalanceCents: number;
}

export interface BankingAlert {
  id: string;
  title: string;
  message: string;
  read: boolean;
}

export interface TransferPayload {
  fromAccountId: string;
  toAccountId: string;
  amountCents: number;
}
