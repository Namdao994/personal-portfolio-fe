import {z} from 'zod';
export const formSchema = z.object({
  name: z
    .string()
    .min(2, {message: 'Name must be at least 2 characters.'})
    .max(20, {message: 'Name must be at most 20 characters.'}),

  email: z.email({message: 'Invalid email format.'}).max(50, {message: 'Email must be at most 50 characters.'}),

  message: z
    .string()
    .min(2, {message: 'Message must be at least 2 characters.'})
    .max(500, {message: 'Message must be at most 500 characters.'}),
});
