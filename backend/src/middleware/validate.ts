import { Request, Response, NextFunction } from "express";
import { ZodSchema, ZodError } from "zod";
import { ValidationError } from "../errors/ValidationError";

type Source = "body" | "query" | "params";

export function validate(schema: ZodSchema, source: Source = "body") {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req[source]);

    if (!result.success) {
      const details = (result.error as ZodError).flatten().fieldErrors;
      return next(new ValidationError("Validation failed", details));
    }

    req[source] = result.data as (typeof req)[typeof source];
    next();
  };
}
