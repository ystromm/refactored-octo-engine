import fastify from "fastify";
import fastifySwagger from "@fastify/swagger";
import fastifySwaggerUi from "@fastify/swagger-ui";
import healthcheck from "./healthcheck";
import user from "./user";

const defaultOptions = {
  logger: true,
  ignoreTrailingSlash: true,
};

export default async function buildApp(
  options: Partial<typeof defaultOptions> = {}
) {
  const server = fastify({ ...options });
  server.register(fastifySwagger, {
    exposeRoute: true,
    openapi: {
      info: { title: "User API", version: "1.0.0" },
      servers: [{ url: "http://localhost:8080" }],
      components: {
        securitySchemes: {
          apiKey: { type: "apiKey", in: "header", name: "Authorization" },
        },
      },
    },
  });
  server.register(fastifySwaggerUi, {
    routePrefix: "/docs",
  });

  server.register(healthcheck);
  server.register(user);

  return server;
}
