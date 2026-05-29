import { accountSchema, type Account } from '../types';

const accountResponse = {
  id: 'acct-002',
  displayName: 'Everyday Checking',
  lastFour: '4821',
  balanceInCents: 8750,
};

export function getAccount(): Account {
  return accountSchema.parse(accountResponse);
}
