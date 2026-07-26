FROM  node:18.20.3-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .

EXPOSE 3001
#Run app
CMD [ "npm", "run", "start" ]