import {z} from 'zod';

export const userdataschema=z.object({
    name: z.string(),
    // email: z.string().email(),
    age: z.number().min(18,'Age must be at least 18'),
    address:z.string().min(10,"Please enter the valid address")
}