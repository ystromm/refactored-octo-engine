import { FastifyInstance, FastifyPluginOptions } from "fastify";

export default async function (
  fastify: FastifyInstance,
  _opts: FastifyPluginOptions
): Promise<void> {
  const userSchema = {
    type: "object",
    properties: {
      name: { type: "string" },
      address: { type: "string" },
      email: { type: "string" },
      telephone: { type: "string" },
    },
    required: ["id", "name", "address", "email", "telephone"],
  };

  fastify.get(
    "/digg/user",
    {
      schema: {
        response: {
          200: {
            description: "List of users",
            type: "array",
            items: userSchema,
          },
        },
      },
    },
    async (_request, reply) => {
      reply.send([
        {
          name: "Kajsa Anka",
          address: "Vägen 13, 12345 Staden",
          email: "kajsa.anka@example.com",
          telephone: "070-1234567",
        },
      ]);
    }
  );

  fastify.post(
    "/digg/user",
    {
      schema: {
        body: userSchema,
        response: {
          201: {
            description: "User created",
            type: "object",
            properties: {
              id: { type: "string" },
            },
          },
        },
      },
    },
    async (_request, reply) => {
      reply.send({ id: "123" });
    }
  );
}
