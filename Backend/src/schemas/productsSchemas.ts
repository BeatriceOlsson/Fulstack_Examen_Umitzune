
export const createProductSchema = {
    body: {
        type: "object",
        required: ["title", "price", "images", "amount", "categoryId"],
        additionalProperties: false,
        properties: {
            title: { type: "string" },
            price: { type: "number" },
            images: {
                type: "array",
                items: { type: "string" },
            },
            amount: { type: "number", minimum: 1 },
            specifications: { type: "string" },
            productInformation: {
                type: "array",
                items: { type: "string" },
            },
            categoryId: { type: "string", pattern: "^[0-9a-fA-F]{24}$" },
        }
    }
};