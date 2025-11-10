import { z } from "zod";

export const withMessage = <T extends z.ZodTypeAny>(
  schema: T,
  message: string
) =>
  z.any().transform((val, ctx) => {
    const res = schema.safeParse(val);
    if (!res.success) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message });
      return z.NEVER; // fail the parse
    }
    return res.data; // preserve original parsed/typed value
  }) as unknown as T;
