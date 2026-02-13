import { FastifyInstance, FastifyPluginOptions, FastifyRequest } from "fastify";
import { z } from "zod";
import * as db from "zapatos/db";
import { v4 as uuidv4 } from "uuid";
const createUserSchema = z.object({
  name: z.string(),
  address: z.string(),
  email: z.string(),
  telephone: z.string(),
});

const getUserSchema = createUserSchema.extend({
  id: z.string(),
});

export default async function (
  fastify: FastifyInstance,
  _opts: FastifyPluginOptions
): Promise<void> {
  fastify.get(
    "/digg/user",
    {
      schema: {
        querystring: {
          type: "object",
          properties: {
            limit: { type: "number", default: 10 },
            offset: { type: "number", default: 0 },
          },
        },
        response: {
          200: {
            type: "object",
            properties: {
              users: {
                description: "Users",
                type: "array",
                items: z.toJSONSchema(getUserSchema, { target: "openapi-3.0" }),
              },
              limit: { type: "number" },
              offset: { type: "number" },
              total: { type: "number" },
            },
            optional: {
              limit: { type: "number" },
              offset: { type: "number" },
            },
          },
        },
      },
    },
    async (
      request: FastifyRequest<{
        Querystring: { limit: number; offset: number };
      }>,
      reply
    ) => {
      const limit = request.query.limit || 10;
      const offset = request.query.offset || 0;
      const users = await db
        .select("users", db.all, { limit, offset })
        .run(request.server.pool);
      const total = await db.count("users", db.all).run(request.server.pool);
      const nextOffset = users.length < limit ? null : offset + users.length;
      reply.send({ users, limit, offset: nextOffset, total });
    }
  );

  fastify.post(
    "/digg/user",
    {
      schema: {
        body: z.toJSONSchema(createUserSchema, { target: "openapi-3.0" }),
      },
    },
    async (
      request: FastifyRequest<{ Body: z.infer<typeof createUserSchema> }>,
      reply
    ) => {
      const id = uuidv4();
      const user = await db
        .insert("users", {
          id,
          name: request.body.name,
          address: request.body.address,
          email: request.body.email,
          telephone: request.body.telephone,
        })
        .run(request.server.pool);
      reply.status(201).send(user);
    }
  );
}
