"use client";
import { useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import Button from "@/components/atoms/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox"
import Link from "next/link";
import { CircleArrowLeft, Eye, EyeOff } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { icons } from "@/public/assets/icons";

const SignUpFormSchema = z.object({
    fullName: z.string().email(),
    email: z.string(),
    password: z.string(),
    acceptTerms: z.boolean().default(false),
});

const SignUpForm = () => {
    const {google} = icons;
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);
    
    const form = useForm<z.infer<typeof SignUpFormSchema>>({
        resolver: zodResolver(SignUpFormSchema),
        defaultValues: {
          fullName: "",
          email: "",
          password: "",
          acceptTerms: true
        },
    });

  const onSubmit = async (values: z.infer<typeof SignUpFormSchema>) => {
    console.log(values);
  }
    
    return (
        <div className="lg:py-10 w-full">
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="auth-form">
                    <div className="flex justify-between font-semibold text-sm md:text-base text-[#667085]">
                        <div className="space-x-1.5 flex lg:items-center lg:w-1/2 cursor-pointer" onClick={() => router.back()}>
                            <CircleArrowLeft />
                            <span>Go back</span>
                        </div>
                        <div className="lg:w-1/2">
                            <p>Have an account? <Link href={"/sign-in"} className="ml-px text-primary">Sign In </Link></p>   
                        </div>
                    </div>
                    <div className="text-primary font-bold text-xl sm:text-2xl lg:text-3xl my-10 lg:my-16">
                        <h1 className="form-title">Register As An Affiliate</h1>
                    </div>
                  
                    <div className="space-y-6 w-full xl:w-4/5">
                        <FormField
                            control={form.control}
                            name="fullName"
                            render={({ field }) => (
                                <FormItem className="">
                                    <div className="">
                                        <FormLabel className="affiliate-form__label">Full Name</FormLabel>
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
                                      <FormLabel className="affiliate-form__label">Email</FormLabel>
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
                                      <FormLabel className="affiliate-form__label">Password</FormLabel>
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
                                            {!showPassword ? <EyeOff color="#B0B3AD"/> : <Eye color="#B0B3AD"/> }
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
                            <FormItem className="flex flex-row items-center mx-2.5 space-x-2 space-y-0">
                              <FormControl>
                                <Checkbox
                                //   checked={field.value}
                                  onCheckedChange={field.onChange}
                                  className="affiliate-form__checkbox"
                                />
                              </FormControl>
                              <div className="leading-none">
                                <FormLabel className="affiliate-form-checkbox__label">
                                    By clicking this box, you accept the Nuxalle Affiliate program <Link href="/terms" className="text-primary underline">Terms and Conditions</Link>
                                </FormLabel>
                              </div>
                            </FormItem>
                          )}
                        />
                        <Button label="Create Account" className="w-full text-xl"/>
                        <Button className="w-full flex justify-center items-center space-x-2 border-[1px] border-[#B0B3AD] bg-white mt-7 text-[#5B5454] text-xl hover:bg-[#F0F0F0] hover:shadow-md">
                           {google} 
                            <span>Sign up with Google</span> 
                        </Button>
                    </div>
                    
                </form>
            </Form>
        </div>
    )
};

export default SignUpForm;