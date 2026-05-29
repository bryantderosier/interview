import type { FastifyInstance } from 'fastify';
import { createPayeeSchema, payeeParamsSchema } from '../schemas/payee.js';
import type { PayeeService } from '../services/payeeService.js';

interface RegisterPayeeRoutesOptions {
  payeeService: PayeeService;
}

export async function registerPayeeRoutes(
  app: FastifyInstance,
  { payeeService }: RegisterPayeeRoutesOptions,
) {
  app.get('/payees', async () => {
    return {
      payees: payeeService.listPayees(),
    };
  });

  app.get('/payees/:id', async (request, reply) => {
    // TODO: Parse the id param, look up the payee, and return 404 when missing.
    return reply.code(501).send({ message: 'Not implemented' });
  });

  app.post('/payees', async (request, reply) => {
    const result = createPayeeSchema.safeParse(request.body);

    if (!result.success) {
      return reply.code(400).send({ message: 'Invalid payee payload' });
    }

    const payee = payeeService.createPayee(result.data);

    return reply.code(201).send({ payee });
  });
}
