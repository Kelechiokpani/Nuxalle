import {z} from "zod"

//Affiliate form validation

export const SignUpFormValidation = z.object({
    fullName: z
        .string()
        .min(2, "Full name must be at least 2 characters.")
        .max(200, "Full name must be at most 200 characters."),
    email: z.string().email("Invalid email address"),
    password: z
        .string()
        .min(8, "Password must be at least 8 characters long.")
        .max(50, "Password must be at most 50 characters long.")
        .regex(/[A-Z]/, "Password must contain at least one uppercase letter.")
        .regex(/[a-z]/, "Password must contain at least one lowercase letter.")
        .regex(/\d/, "Password must contain at least one number.")
        .regex(/[@$!%*?&#]/, "Password must contain at least one special character."),
    acceptTerms: z
        .boolean()
        .default(false)
        .refine((value) => value === true, {
            message:
                "You must consent to Terms and Conditions in order to proceed",
        }),
});

export const CompleteFormValidation = z.object({
    phoneNumber: z
        .string()
        .refine(
            (phone) => /^(\+)?\d{10,15}$/.test(phone),
            "Invalid phone number"
        ),
    country: z
        .string()
        .min(2, "Country name must be at least 2 characters")
        .max(200, "Country name must be at most 200 characters"),
    city: z
        .string()
        .min(2, "City name must be at least 2 characters")
        .max(200, "City name must be at most 200 characters"),
    message: z
        .string()
        .min(2, "message must be at least 2 characters")
        .max(500, "message must be at most 500 characters"),
});