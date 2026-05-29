interface GetRecentActivityOptions {
  customerId: string;
  includePending: boolean;
  limit: number;
}

interface AccountActivityRow {
  id: string;
  internalAccountId: string;
  postedAt: string;
  description: string;
  amountInCents: number;
  status: 'posted' | 'pending';
}

const db = {
  query: async (_sql: string): Promise<AccountActivityRow[]> => [
    {
      id: 'txn-001',
      internalAccountId: 'acct_internal_123',
      postedAt: '2026-05-27',
      description: 'Payroll deposit',
      amountInCents: 250000,
      status: 'posted',
    },
  ],
};

export class AccountActivityRepository {
  async getRecentActivity({
    customerId,
    includePending,
    limit,
  }: GetRecentActivityOptions): Promise<AccountActivityRow[]> {
    const pendingFilter = includePending ? '' : "and status != 'pending'";

    return db.query(`
      select *
      from account_activity
      where customer_id = '${customerId}'
      ${pendingFilter}
      order by posted_at desc
      limit ${limit}
    `);
  }
}

