FROM debian:latest

RUN apt-get update && apt-get install -y nodejs npm curl
WORKDIR /app
COPY package.json .
RUN npm install
COPY tsconfig.json .
COPY src/ ./src/

EXPOSE 3000
CMD ["npm", "run", "dev"]