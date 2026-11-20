import type { FastifyInstance } from "fastify";
import type { ProductDocument, Product, ProductRespons } from "../types/productInterface.js";
import { categoryExists } from "../services/categoryServices.js";
import { createProductSchema } from "../schemas/productsSchemas.js";
import { productToJSON } from "../services/productServices.js";


export async function productsRouter(fastify: FastifyInstance) {
    //Koppling till DB, hanteras som en plug in.
    const db = fastify.mongo.db;
    if(!db) {
        throw new Error("Databas är inte ansluten");
    }
    const dbProducts = await db.collection<ProductDocument>("products");


    fastify.get<{ Reply: ProductRespons[] | {error: string }}>("/", async (request, reply) => {
        const products = (await dbProducts.find().toArray()).map(productToJSON);
        reply.status(200).send(products);
    });

    fastify.get<{ Reply: ProductRespons | { error: string}; Params: { _id: string} }>("/:_id", async (request, reply) => {
        const {ObjectId} = fastify.mongo;

        if(!ObjectId.isValid(request.params._id)) {
            return reply.status(400).send({ error: "Ogiltigt produkt-ID" });
        }

        const product = await dbProducts.findOne({ _id: new ObjectId(request.params._id) });

        if(!product) {
            return reply.status(400).send({ error: "Produkten hittades inte" });
        }

        return reply.status(200).send(productToJSON(product));
    })

    fastify.post<{ Body: Product, Reply: ProductRespons | { error: string } }>("/", { schema: createProductSchema }, async (request, reply) => {
        const {categoryId, ...productData} = request.body;

        const categoryValid = await categoryExists(fastify.mongo.db!, categoryId);
        if(!categoryValid) {
            return reply.status(404).send({ error: "Categori hittades inte" });
        }

        const {ObjectId} = fastify.mongo;
        const newProduct =  { ...productData, categoryId: new ObjectId(categoryId) };

        const result = await dbProducts.insertOne(newProduct);

        return reply.status(201).send({ ...newProduct, _id: result.insertedId.toString(), categoryId: categoryId.toString()});
    })
}