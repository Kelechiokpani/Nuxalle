"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

// import { useState } from "react";
// // import Image from "next/image";
// import { z } from "zod";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { useForm } from "react-hook-form";
// // import Button from "@/components/atoms/button";
// // import {
// //   Form,
// //   FormControl,
// //   FormField,
// //   FormItem,
// //   FormLabel,
// //   FormMessage,
// // } from "@/components/ui/form";
// // import { Input } from "@/components/ui/input";
// // import { Checkbox } from "@/components/ui/checkbox";
// // import { SignUpFormValidation } from "@/lib/validation";
// // import Link from "next/link";
// // // import { CircleArrowLeft, Eye, EyeOff } from "lucide-react";
// // import { useRouter } from "next/navigation";

const SignUpForm = () => {
  // const router = useRouter();
  // // const [showPassword, setShowPassword] = useState(false);
  // const [isLoading, setIsLoading] = useState(false);
  // const [errorMessage, setErrorMessage] = useState("");

  // const form = useForm<z.infer<typeof SignUpFormValidation>>({
  //   resolver: zodResolver(SignUpFormValidation),
  //   defaultValues: {
  //     fullName: "",
  //     email: "",
  //     password: "",
  //     acceptTerms: false,
  //   },
  // });

  // const onSubmit = async (values: z.infer<typeof SignUpFormValidation>) => {
  //   setIsLoading(true);
  //   setErrorMessage("");

  //   const initialData = {
  //     full_name: values.fullName,
  //     email: values.email,
  //     password: values.password,
  //     terms_signed: values.acceptTerms,
  //   };

  //   sessionStorage.setItem("initialData", JSON.stringify(initialData));

  //   router.push("/affiliates/complete-sign-up");
  // };

  const formRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname(); // Detect route changes

  useEffect(() => {
    const initForm = () => {
      if ((window as any).SF) {
        (window as any).SF.loadForm("m1rxhrx0av2gormt7lx"); // Replace with actual form ID
      } else {
        console.error("Sender Form script not loaded.");
      }
    };

    initForm(); // Run when component mounts and when route changes

    return () => {
      if (formRef.current) {
        formRef.current.innerHTML = ""; // Clear form when unmounting
      }
    };
  }, [pathname]); // Re-run when the route changes

  return (
    <div className="lg:py-10 w-full">
      <div
        style={{ textAlign: "left" }}
        className="sender-form-field"
        data-sender-form-id="m1rxhrx0av2gormt7lx"
        ref={formRef}
      />
      {/* <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="auth-form">
          <div className="flex justify-between font-semibold text-sm md:text-base text-[#667085]">
            <div
              className="space-x-1.5 flex items-center cursor-pointer"
              onClick={() => router.back()}
            >
              <CircleArrowLeft />
              <span>Go back</span>
            </div>
            <div className="">
              <p>
                Have an account?{" "}
                <Link href={"/sign-in"} className="ml-px text-primary">
                  Sign In{" "}
                </Link>
              </p>
            </div>
          </div>
          <div className="text-primary font-bold text-xl sm:text-3xl my-10 lg:my-16">
            <h1 className="form-title">Register As An Affiliate</h1>
          </div>

          <div className="space-y-6 w-full xl:w-4/5">
            <FormField
              control={form.control}
              name="fullName"
              render={({ field }) => (
                <FormItem className="">
                  <div className="">
                    <FormLabel className="affiliate-form__label">
                      Full Name
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Your name"
                        className="affiliate-form__input"
                        {...field}
                      />
                    </FormControl>
                  </div>
                  <FormMessage className="shad-form-message" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <div className="">
                    <FormLabel className="affiliate-form__label">
                      Email
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Your email"
                        className="affiliate-form__input"
                        {...field}
                      />
                    </FormControl>
                  </div>
                  <FormMessage className="shad-form-message" />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <div className="">
                    <FormLabel className="affiliate-form__label">
                      Password
                    </FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input
                          type={!showPassword ? "password" : "text"}
                          placeholder="Password"
                          className="affiliate-form__input"
                          {...field}
                        />
                        <button
                          type="button"
                          className="absolute right-4 top-1/2 -translate-y-1/2"
                          onClick={() => setShowPassword((prev) => !prev)}
                        >
                          {!showPassword ? (
                            <EyeOff color="#B0B3AD" />
                          ) : (
                            <Eye color="#B0B3AD" />
                          )}
                        </button>
                      </div>
                    </FormControl>
                  </div>
                  <FormMessage className="shad-form-message" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="acceptTerms"
              render={({ field }) => (
                <FormItem className="flex-1">
                    <div className="flex flex-row items-center mx-2.5 space-x-2 space-y-0">
                        <FormControl>
                            <Checkbox
                              checked={field.value}
                              onCheckedChange={field.onChange}
                              className="affiliate-form__checkbox"
                            />
                        </FormControl>
                        <div className="leading-none">
                            <FormLabel className="affiliate-form-checkbox__label">
                              By clicking this box, you accept the Nuxalle Affiliate
                              program{" "}
                              <Link href="/privacy-policy" className="text-primary underline">
                                Terms and Conditions
                              </Link>
                            </FormLabel>
                        </div>
                    </div>
                    <FormMessage className="shad-form-message" />
                </FormItem>
              )}
            />
            
            <Button
                className="flex items-center justify-center w-full text-base md:text-xl"
                type="submit"
                disabled={isLoading}
            >
                <span>Create Account</span>
                {isLoading && (
                  <Image
                    src="/assets/loader.svg"
                    alt="loader"
                    width={22}
                    height={22}
                    className="ml-2 animate-spin"
                  />
                )}
            </Button>
            {errorMessage && <p className="error-message">*{errorMessage}</p>}   
          </div>
        </form>
      </Form> */}
    </div>
  );
};

export default SignUpForm;
