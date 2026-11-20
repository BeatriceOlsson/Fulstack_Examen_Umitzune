import type { FastifyInstance } from "fastify";
import type { Category, CategoryRespons,  } from "../types/categoryInterface.js";
import { createCategorySchema } from "../schemas/categorySchemas.js";
import { categoryToJSON } from "../services/categoryServices.js";

export async function categoryRouter(fastify: FastifyInstance) {

    const db = fastify.mongo.db;
    if(!db) {
        throw new Error("Databas är inte ansluten");
    }
    const dbCategories = await db.collection<Category>("categories");

    fastify.get<{ Reply: CategoryRespons[] | {error: string }}>("/", async (request, reply) => {
        const categories = await dbCategories.find().toArray();
        reply.status(200).send(categories.map(categoryToJSON));
    });

    fastify.post<{ Body: Category, Reply: CategoryRespons | { error: string } }>("/", { schema: createCategorySchema }, async (request, reply) => {
        const newCategory = request.body;
        const result = await dbCategories.insertOne(newCategory);
        return reply.status(201).send({ ...newCategory, _id: result.insertedId.toString()});
    })
}