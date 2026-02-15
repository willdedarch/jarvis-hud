# Estagio 1: Build da aplicacao
FROM node:18-alpine AS builder

# Definir diretorio de trabalho
WORKDIR /app

# Copiar arquivos de dependencias
COPY package*.json ./

# Instalar dependencias
RUN npm ci --silent

# Copiar codigo fonte
COPY . .

# Build da aplicacao
RUN npm run build

# Estagio 2: Servidor de producao com Nginx
FROM nginx:alpine AS production

# Copiar configuracao customizada do Nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copiar arquivos buildados do estagio anterior
COPY --from=builder /app/dist /usr/share/nginx/html

# Expor porta
EXPOSE 3000

# Iniciar Nginx
CMD ["nginx", "-g", "daemon off;"]
