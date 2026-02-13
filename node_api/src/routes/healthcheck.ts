import { FastifyInstance, FastifyPluginOptions } from "fastify";

export default async function (
  fastify: FastifyInstance,
  _opts: FastifyPluginOptions
): Promise<void> {
  fastify.get(
    "/healthcheck",
    {
      schema: {
        response: {
          200: {
            description: "Everything is fine",
            type: "object",
            properties: {
              hunky: { type: "string", example: "dory" },
            },
          },
        },
      },
    },
    async (_request, reply) => {
      reply.send({ hunky: "dory" });
    }
  );
}
