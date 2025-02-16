"use client";
import { usePathname } from "next/navigation";
import React, { useEffect, useRef } from "react";
import { useState } from "react";
import Image from "next/image";
import { z } from "zod";
// import { toFormikValidationSchema } from "zod-formik-adapter";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import Button from "@/components/atoms/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { SignUpFormValidation } from "@/lib/validation";
import Link from "next/link";
import { CircleArrowLeft, Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";
import {useFormik} from "formik";

const SignUpFormSchema = z.object({
    firstname: z.string().min(2, "First Name is required"),
    lastname: z.string().min(2, "Last Name is required"),
    // phone: z.string().min(2, "Phone number is required"),
    email: z.string().email("Invalid email"),
    acceptTerms: z.literal(true, {
        errorMap: () => ({ message: "You must accept the Terms" }),
    }),
}) as any;

const validate = (values: any) => {
    const result = SignUpFormSchema.safeParse(values);
    if (!result.success) {
        return result.error.flatten().fieldErrors; // Returns errors in Formik format
    }
    return {}; // No errors
};

const SignUpForm = () => {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const formik = useFormik({
        initialValues: {
            firstname: "",
            lastname: "",
            email: "",
            // phone:"",
            acceptTerms: false,
        },
        validate,
        onSubmit: async (values:any) => {
            console.log("Submitting Form:", values);

            setLoading(true);
            setMessage("");

            try {
                const response = await fetch("/api/affiliate", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(values),
                });

                const data = await response.json();

                if (!response.ok) {
                    console.error("API Error:", data);
                    setError(data.message || "Failed to register as an affiliate.");
                } else {
                    setMessage(data?.message);
                    console.log(data, "api data")
                    formik.resetForm()
                    // sessionStorage.setItem("initialData", JSON.stringify(values));
                    // router.push("/affiliates/complete-sign-up");
                }
            } catch (error) {
                console.error("Request Failed:", error);
                setError("Something went wrong. Please try again.");
            } finally {
                setLoading(false);
            }
        },
    });

  return (
      <div className="lg:py-10 w-full">
          <div className="auth-form">
              <div className="flex justify-between font-semibold text-sm md:text-base text-[#667085]">
                  <div className="space-x-1.5 flex items-center cursor-pointer" onClick={() => router.back()}>
                      <CircleArrowLeft/>
                      <span>Go back</span>
                  </div>
                  {/*<p>*/}
                  {/*    Have an account? <Link href="/sign-in" className="ml-px text-primary">Sign In</Link>*/}
                  {/*</p>*/}
              </div>

              <h1 className="text-primary font-bold text-xl sm:text-3xl my-10 lg:my-16">Register As An Affiliate</h1>

              <div className="space-y-6 w-full xl:w-4/5">
                  {/* First Name */}
                  <div>
                      <label className="affiliate-form__label">First Name</label>
                      <Input
                          type="text"
                          name="firstname"
                          placeholder="Your firstname"
                          className="affiliate-form__input"
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          value={formik.values.firstname}
                      />
                      {formik.errors.firstname && formik.touched.firstname && (
                          <p className="text-red-500 text-sm">{String(formik.errors.firstname)}</p>
                      )}
                  </div>

                  {/* Last Name */}
                  <div>
                      <label className="affiliate-form__label">Last Name</label>
                      <Input
                          type="text"
                          name="lastname"
                          placeholder="Your lastname"
                          className="affiliate-form__input"
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          value={formik.values.lastname}
                      />
                      {formik.errors.lastname && formik.touched.lastname && (
                          <p className="text-red-500 text-sm">{String(formik.errors.lastname)}</p>
                      )}
                  </div>

                  {/* Email */}
                  <div>
                      <label className="affiliate-form__label">Email</label>
                      <Input
                          type="email"
                          name="email"
                          placeholder="Your email"
                          className="affiliate-form__input"
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          value={formik.values.email}
                      />
                      {formik.errors.email && formik.touched.email && (
                          <p className="text-red-500 text-sm">{String(formik.errors.email)}</p>
                      )}
                  </div>


                  {/* Phone Number */}
                  {/*<div>*/}
                  {/*    <label className="affiliate-form__label">Phone Number</label>*/}
                  {/*    <Input*/}
                  {/*        type="phone"*/}
                  {/*        name="phone"*/}
                  {/*        placeholder="Your phone number"*/}
                  {/*        className="affiliate-form__input"*/}
                  {/*        onChange={formik.handleChange}*/}
                  {/*        onBlur={formik.handleBlur}*/}
                  {/*        value={formik.values.phone}*/}
                  {/*    />*/}
                  {/*    {formik.errors.phone && formik.touched.phone && (*/}
                  {/*        <p className="text-red-500 text-sm">{String(formik.errors.phone)}</p>*/}
                  {/*    )}*/}
                  {/*</div>*/}

                  {/* Accept Terms */}
                  <div className="flex items-center space-x-2">
                      <Checkbox
                          checked={formik.values.acceptTerms}
                          onCheckedChange={(value) => formik.setFieldValue("acceptTerms", value)}
                      />
                      <label className="text-sm">
                          By clicking this box, you accept the{" "}
                          <Link href="/privacy-policy" className="text-primary underline">Terms and Conditions</Link>
                      </label>
                  </div>

                  {formik.errors.acceptTerms && formik.touched.acceptTerms && (
                      <p className="text-red-500 text-sm">{String(formik.errors.acceptTerms)}</p>
                  )}


                  {/* Submit Button */}
                  <Button type="submit"
                          onClick={formik.handleSubmit}
                          className="w-full text-base md:text-xl flex items-center justify-center"
                          disabled={loading}>
                      {loading ? "Please wait..." : "Join Affiliate"}
                      {loading && <Image src="/assets/loader.svg" alt="Loading..." width={22} height={22}
                                         className="ml-2 animate-spin"/>}
                  </Button>

                  {/* Error and Message */}
                  {message && <p className="text-green-600 text-sm mt-2 font-bold">{message}</p>}
                  {error && <p className="text-red-500 text-sm mt-2 font-bold">{error}</p>}
              </div>
          </div>
      </div>
  );
};

export default SignUpForm;
