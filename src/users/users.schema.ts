import * as z from "zod";

export const UserIdParamsSchema = z.object({
    id: z.coerce.number().int().positive(),
});

export const NewUserSchema = z.object({
    name: z.string().trim().min(1),
    email: z.string().trim().toLowerCase().pipe(z.email()),
});

export const UserUpdateSchema = NewUserSchema.partial().refine(
    (data) => Object.keys(data).length > 0,
    { error: "Provide at least one of the following: name or email" },
);

export type NewUser = z.infer<typeof NewUserSchema>; // { name: string; email: string }
export type UserUpdate = z.infer<typeof UserUpdateSchema>; // { name?: string; email?: string }
