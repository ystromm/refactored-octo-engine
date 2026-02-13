import fastify from "fastify";
import fastifySwagger from "@fastify/swagger";
import fastifySwaggerUi from "@fastify/swagger-ui";
import fastifyCors from "@fastify/cors";
import type { Pool } from "pg";
import pg from "pg";
import healthcheck from "./routes/healthcheck";
import user from "./routes/user";
import admin from "./routes/populate";

const defaultOptions = {
  logger: true,
  ignoreTrailingSlash: true,
};

declare module "fastify" {
  interface FastifyInstance {
    pool: Pool;
  }
}

export default async function buildApp(
  options: Partial<typeof defaultOptions> = {}
) {
  const server = fastify({ ...options });

  server.register(fastifyCors, {
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  });

  const pool = new pg.Pool({
    connectionString: process.env.DATABASE_URL,
  });
  pool.on("error", (err) => server.log.error(err, "Pool error"));
  server.decorate("pool", pool);
  server.addHook("onClose", async (instance) => {
    await instance.pool.end();
  });

  server.register(fastifySwagger, {
    openapi: {
      info: { title: "User API", version: "1.0.0" },
      servers: [{ url: "http://localhost:8080" }],
    //   components: {
    //     securitySchemes: {
    //       apiKey: { type: "apiKey", in: "header", name: "Authorization" },
    //     },
    //   },
    },
  });
  server.register(fastifySwaggerUi, {
    routePrefix: "/docs",
  });

  server.register(healthcheck);
  server.register(user);
  server.register(admin);

  return server;
}
