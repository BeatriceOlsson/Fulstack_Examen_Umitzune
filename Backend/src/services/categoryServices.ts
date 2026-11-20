import { ObjectId } from "@fastify/mongodb";
import type { Db } from "mongodb";
import type { CategoryDockument, CategoryRespons } from "../types/categoryInterface.js";


export async function categoryExists(db: Db, categoryId: string): Promise<boolean> {

    if(!ObjectId.isValid(categoryId)) {
        return false;
    }

    const category = await db.collection("categories").findOne({ _id: new ObjectId(categoryId) });

    return Boolean(category);
}

export function categoryToJSON( doc: CategoryDockument): CategoryRespons {
    return {
        ...doc,
        _id: doc._id!.toString(),
    }
} 