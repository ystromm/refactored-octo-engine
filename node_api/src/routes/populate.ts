import { FastifyInstance, FastifyPluginOptions, FastifyRequest } from "fastify";
import * as db from "zapatos/db";
import { fakerSV as faker } from "@faker-js/faker";

export default async function (
  fastify: FastifyInstance,
  _opts: FastifyPluginOptions
): Promise<void> {
  fastify.post(
    "/populate",
    {
      schema: {
        body: {
          type: "object",
          properties: {
            count: { type: "number" },
          },
        },
        response: {
          200: {
            type: "object",
            properties: {
              count: { type: "number" },
            },
          },
        },
      },
    },
    async (request: FastifyRequest<{ Body: { count: number } }>, reply) => {
      const count = request.body.count || 1000;
      for (let i = 0; i < count; i++) {
        const user = {
          id: faker.string.uuid(),
          name: faker.person.fullName(),
          email: faker.internet.email(),
          telephone: faker.phone.number(),
          address: faker.location.streetAddress(),
        };
        await db.insert("users", user).run(request.server.pool);
      }
      const total = await db.count("users", db.all).run(request.server.pool);
      reply.send({ count: total });
    }
  );
}
