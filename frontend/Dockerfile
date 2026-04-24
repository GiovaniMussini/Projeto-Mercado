FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# Expõe a porta do Vite
EXPOSE 5173

# Executa em modo desenvolvimento para expor a rede para fora do container
CMD ["npm", "run", "dev", "--", "--host"]
