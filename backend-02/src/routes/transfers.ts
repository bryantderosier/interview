import type { FastifyInstance } from 'fastify';
import { createTransferSchema } from '../schemas/transfer.js';
import type { TransferService } from '../services/transferService.js';

interface RegisterTransferRoutesOptions {
  transferService: TransferService;
}

export async function registerTransferRoutes(
  app: FastifyInstance,
  { transferService }: RegisterTransferRoutesOptions,
) {
  app.post('/transfers', async (request, reply) => {
    const result = createTransferSchema.safeParse(request.body);

    if (!result.success) {
      return reply.code(400).send({ message: 'Invalid transfer payload' });
    }

    const decision = transferService.createTransfer(result.data);

    if (decision.status === 'rejected') {
      return reply.code(422).send({ message: decision.message });
    }

    return reply.code(201).send({ transfer: decision.transfer });
  });
}
