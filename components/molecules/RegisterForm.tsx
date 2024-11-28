import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import Button from "@/components/atoms/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
// import Image from "next/image";
import Link from "next/link";


const registerFormSchema = z.object({
    email: z.string().email(),
    fullName: z.string(),
    password: z.string(),
});
const RegisterForm = () => {
    const form = useForm<z.infer<typeof registerFormSchema>>({
        resolver: zodResolver(registerFormSchema),
        defaultValues: {
          fullName: "",
          email: "",
          password: "",
        },
    });
    
    function onSubmit(values: z.infer<typeof registerFormSchema>) {
    
        console.log(values);
    }
    
    return (
        <div className="">
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="auth-form">
                    <div className="flex justify-center">
                        <div className="">
                            <span>icon</span>
                            <span>Go back</span>
                        </div>
                        <div className="">
                            <span>Have an account?</span>
                            <Link
                                href={"/sign-in"}
                                className="ml-1 font-medium text-brand"
                            >
                            Sign In
                            </Link>
                        </div>
                    </div>
                    <div className="">
                        <h1 className="form-title">Register Form</h1>
                    </div>
                  
                    <div className="">
                        <FormField
                            control={form.control}
                            name="fullName"
                            render={({ field }) => (
                                <FormItem className="">
                                    <div className="shad-form-item">
                                        <FormLabel className="shad-form-label">Full Name</FormLabel>
                                        <FormControl>
                                          <Input
                                            placeholder="Enter Your full name"
                                            className="shad-input"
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
                                    <div className="shad-form-item">
                                      <FormLabel className="shad-form-label">Email</FormLabel>
                                      <FormControl>
                                        <Input
                                          placeholder="Your email"
                                          className="shad-input"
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
                                    <div className="shad-form-item">
                                      <FormLabel className="shad-form-label">Password</FormLabel>
                                      <FormControl>
                                        <Input
                                          placeholder="Password"
                                          className="shad-input"
                                          {...field}
                                        />
                                      </FormControl>
                                    </div>
                
                                    <FormMessage className="shad-form-message" />
                                </FormItem>
                            )}
                        />
        
                    </div>
                    
                    <div className="">
                        <p>By clicking this box, you accept the Nuxalle Affiliate program <Link href="/terms">Terms and Conditions</Link></p>
                    </div>
                    <Button label="Create Account"/>
                </form>
            </Form>
        </div>
    )
} 

export default RegisterForm;