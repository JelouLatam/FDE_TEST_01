FROM node:22-slim

# Install OpenSSL for Prisma and procps for NestJS watch mode
RUN apt-get update -y && apt-get install -y openssl procps

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# Generate Prisma Client
RUN npx prisma generate

# Build NestJS app
RUN npm run build

EXPOSE 3000

CMD ["npm", "run", "start:dev"]