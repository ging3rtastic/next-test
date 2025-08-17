import {z} from 'zod';

const productSchema = z.object({
    name  : z.string().min(1, "Name is required"),
    price : z.number().positive("Price must be a positive number")
})


export default productSchema;
