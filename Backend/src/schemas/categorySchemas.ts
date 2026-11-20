
export const createCategorySchema = {
    body: {
        type: "object",
        required: ["name", "image"],
        additionalProperties: false,
        properties: {
            name: { type: "string" },   
            image: { type: "string" },
        }
    }
};