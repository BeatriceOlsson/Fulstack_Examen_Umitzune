import type { ProductDocument, ProductRespons } from "../types/productInterface.js";

export function productToJSON( doc: ProductDocument): ProductRespons {
    return {
        ...doc,
        _id: doc._id!.toString(),
        categoryId: doc.categoryId.toString()
    }
} 