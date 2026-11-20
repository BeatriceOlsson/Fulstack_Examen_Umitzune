import type { ObjectId } from "@fastify/mongodb";

export interface Product {
    title: string;
    price: number;
    images: string [];
    amount: number;
    specifications?: string | undefined;
    productInformation?: string [] | undefined;
    categoryId: string;
}

export interface ProductDocument extends Omit<Product, "categoryId"> {
    _id?: ObjectId;
    categoryId: ObjectId;
}

export interface ProductRespons extends Product {
    _id: string;
}