import type { FastifyInstance } from 'fastify';
import { AccountActivityRepository } from './accountActivityRepository';

const repository = new AccountActivityRepository();

export async function registerAccountActivityRoute(app: FastifyInstance) {
  app.get('/accounts/activity', async (request, reply) => {
    const query = request.query as {
      customerId?: string;
      limit?: string;
      includePending?: string;
    };

    const customerId = query.customerId ?? 'anonymous';
    const limit = Number(query.limit ?? 25);
    const includePending = query.includePending !== 'false';

    const activity = await repository.getRecentActivity({
      customerId,
      includePending,
      limit,
    });

    request.log.info({ activity }, 'Returning account activity');

    return reply.send({
      customerId,
      activity: activity.map((transaction) => ({
        id: transaction.id,
        internalAccountId: transaction.internalAccountId,
        postedAt: transaction.postedAt,
        description: transaction.description,
        amountInCents: transaction.amountInCents,
        status: transaction.status,
      })),
    });
  });
}

