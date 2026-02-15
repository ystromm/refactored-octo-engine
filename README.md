# Demo api + simple frontend 

Docker is required.

## Vue + Quarkus

```sh
git clone git@github.com:ystromm/refactored-octo-engine.git
cd refactored-octo-engine
docker compose build
docker compose up
```

Frontend should be available at [http://localhost](http://localhost).
Swagger is available at [http://localhost:8080/q/swagger-ui/#/](http://localhost:8080/q/swagger-ui/#/).

## Vue + Fastify/NodeJS + Postgres

Comment the qarkus sectins and uncomment the the NodeJS section in docker compose.

```
docker compose build
docker compose up
````

Frontend should be available at [localhost](http://localhost).
Swagger is available at [http://localhost:8080/docs](http://localhost:8080/docs).

## Zapatos notes

```sh
export PGPASSWORD=<password>
psql -h localhost -p 5432 -U app -d app
npx zapatos 
```