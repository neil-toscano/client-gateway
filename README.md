# Product Microservice

## Dev

1. Clonar Repositorio
2. Instalar dependencias
3. Crear archivo .env basado en env.template
4. Ejecutar Migracion

```sh
npx prisma migrate dev
```

5. Ejecutar

```sh
pnpm run start:dev
```

## docker run -d --name nats-main -p 4222:4222 -p 6222:6222 -p 8222:8222 nats
