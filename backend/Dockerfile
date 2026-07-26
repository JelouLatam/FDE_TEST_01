#FROM  node:18-alpine AS build
FROM  node:18.20.3-alpine AS build
#FROM  node:18 AS build
WORKDIR /app
COPY package*.json ./
COPY tsconfig.json ./tsconfig.json
#COPY prisma/schema.prisma ./prisma/schema.prisma
#COPY prisma/seed.ts ./prisma/seed.ts
RUN npm install
COPY . .

# compile
#RUN npm install
#RUN npm run prisma:generate
#RUN npm run dev
#RUN npm install bycrypt
RUN npx prisma generate
RUN npm run build

# run app
#FROM node:18
#FROM  node:18-alpine
FROM  node:18.20.3-alpine
WORKDIR /app
#COPY /node_modules ./node_modules
#COPY /dist ./dist
COPY --from=build /app /app
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist

EXPOSE 3000
#Run app
CMD [ "node", "dist/app.js" ]