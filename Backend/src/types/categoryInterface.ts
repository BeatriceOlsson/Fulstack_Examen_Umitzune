import type { ObjectId } from "@fastify/mongodb";

export interface Category {
    name: string;
    image: string;
}

export interface CategoryDockument extends Omit<Category, "_id"> {
    _id?: ObjectId;
}

export interface CategoryRespons extends Category {
    _id: string;
}