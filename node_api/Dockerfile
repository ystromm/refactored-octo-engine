FROM node:24-alpine

WORKDIR /app

COPY package.json package-lock.json tsconfig.json ./

RUN npm ci

COPY src ./src

RUN npm run build

EXPOSE 8080

CMD ["npm", "start"]