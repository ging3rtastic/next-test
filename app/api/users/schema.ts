import { extname } from 'path';
import {z} from 'zod';

const userSchema = z.object({
    name : z.string().min(1, "Name is required"),
    email: z.string().email("Invalid email format"),
})

export default userSchema;