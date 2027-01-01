import { z } from "zod";
import { fromZodError } from "zod-validation-error";

// Include secret environment variables here
export const processEnvSchema = z.object({
  BACKEND_PORT: z.string().min(1),
  FRONTEND_PORT: z.string().min(1)
});

export function validateProcessEnv() {
  const envParseResult = processEnvSchema.safeParse(process.env);
  if (!envParseResult.success) {
    // eslint-disable-next-line no-console
    console.error(fromZodError(envParseResult.error));
    process.exit(1);
  }
}
