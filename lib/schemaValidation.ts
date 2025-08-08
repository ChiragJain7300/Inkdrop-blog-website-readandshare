import z, { email } from "zod";

export const signInSchema = z.object({
  email: z.email("Please enter valid email").nonempty("Email is mandatory"),
  password: z.string().nonempty("Password is mandatory"),
});

export const registerSchema = z.object({
  email: z.email("Please enter a valid email"),
  password: z
    .string()
    .nonempty("Password is required")
    .min(6, "The Password must contain at least 6 characters")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/,
      "Password must include at least one uppercase letter, one lowercase letter, one number, and one special character (@, $, !, %, *, ?, &)."
    ),
  username: z
    .string()
    .nonempty("Username is required")
    .regex(
      /^[a-zA-Z0-9_]+$/,
      "Username can only contain letters, numbers, and underscores"
    )
    .min(3, "Username must be at least 3 characters"),
  personalDetails: z
    .object({
      firstName: z.string().min(3, "First name must be at least 3 characters"),
      lastName: z.string().min(3, "Last name must be at least 3 characters"),
      bio: z.string().min(20, "Bio must be at least 20 characters"),
    })
    .optional(),
  image: z.string().optional(),
});
