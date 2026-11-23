import 'dotenv/config';
import Fastify from "fastify";
import fastifyMongo from "@fastify/mongodb";
import cors from "@fastify/cors";
import { productsRouter } from "./routes/products.js"
import { categoryRouter } from './routes/category.js';

const server = Fastify({
    logger: {
        transport: {
            target: "pino-pretty",
            options: {
                colorize: true
            }
        }
    }
});
//Koppla till db
server.register(fastifyMongo, {
    forceClose: true,
    url: process.env.MONGO_URI || "mongodb://localhost:27017/mydatabase"
});

//Tillåter kommunickation med front end
await server.register(cors, {
    origin: true
});

server.get("/", async () => {
    return { message: "Hello, World!" };
});

//Anroppar router och ahnterar det som en plug in.
server.register(productsRouter, { prefix: "/api/products" });
server.register(categoryRouter, { prefix: "/api/categories" });

const start = async () => {
    try {
        const port = Number(process.env.PORT) || 3000;
        await server.listen({ port, host: "0.0.0.0" });
        server.log.info("Server is running on port " + port);
    } catch (err) {
        server.log.error(err);
        process.exit(1);
    }
};

start();