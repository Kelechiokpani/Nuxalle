"use client";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import Button from "@/components/atoms/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage} from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
// import Link from "next/link";
import { CircleArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
const Countries = [
    {id: 1, countryName: "Nigeria"},
    {id: 2, countryName: "USA"},
    {id: 3, countryName: "Austria"},     
];

const Cities = [    
    {id: 1, cityName: "Porthacourt"},
    {id: 1, cityName: "Aba"},
]

const completeFormSchema = z.object({
    phoneNumber: z.string(),
    country: z.string(),
    city: z.string(),
    message: z.string(),
});

const CompleteSignUpForm = () => {
    const router = useRouter();
    
    const form = useForm<z.infer<typeof completeFormSchema>>({
        resolver: zodResolver(completeFormSchema),
        defaultValues: {
          phoneNumber: "",
          country: "",
          city: "",
          message: "",
        },
    });

  const onSubmit = async (values: z.infer<typeof completeFormSchema>) => {
    console.log(values);
  }
    
    return (
        <div className="lg:py-10 w-full">
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="auth-form">
                    <div className="flex justify-between font-semibold text-sm md:text-base text-[#667085]">
                        <div className="flex-1 space-x-1.5 flex items-center cursor-pointer" onClick={() => router.back()}>
                            <CircleArrowLeft />
                            <span>Go back</span>
                        </div>
                    </div>
                    <div className="text-primary font-bold text-xl sm:text-3xl my-10 lg:my-16">
                        <h1 className="form-title">Complete Registration</h1>
                    </div>
                  
                    <div className="space-y-6 w-full xl:w-4/5">
                        <FormField
                            control={form.control}
                            name="phoneNumber"
                            render={({ field }) => (
                                <FormItem className="">
                                    <div className="">
                                        <FormLabel className="affiliate-form__label">Phone Number</FormLabel>
                                        <FormControl>
                                          <Input
                                            placeholder="Phone Number"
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
                            name="country"
                            render={({ field }) => (
                                <FormItem>
                                    <div className="">
                                      <FormLabel className="affiliate-form__label">Country</FormLabel>
                                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                          <SelectTrigger className="select-trigger">
                                            <SelectValue placeholder="Select your country" />
                                          </SelectTrigger>
                                        </FormControl>
                                        <SelectContent className="select-content">
                                          {Countries.map((country) => (
                                            <SelectItem key={country.id} value={country.countryName}>
                                                <p>{country.countryName}</p>
                                            </SelectItem>
                                          ))}
                                        </SelectContent>
                                      </Select>
                                    </div>
                                    <FormMessage className="shad-form-message" />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="country"
                            render={({ field }) => (
                                <FormItem>
                                    <div className="">
                                      <FormLabel className="affiliate-form__label">City</FormLabel>
                                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                          <SelectTrigger className="select-trigger">
                                            <SelectValue placeholder="Select your city"/>
                                          </SelectTrigger>
                                        </FormControl>
                                        <SelectContent className="select-content">
                                          {Cities.map((city) => (
                                            <SelectItem key={city.id} value={city.cityName}>
                                                <p>{city.cityName}</p>
                                            </SelectItem>
                                          ))}
                                        </SelectContent>
                                      </Select>
                                    </div>
                                    <FormMessage className="shad-form-message" />
                                </FormItem>
                            )}
                        />
                        
                        <FormField
                            control={form.control}
                            name="message"
                            render={({ field }) => (
                                <FormItem className="flex-1">
                                    <FormLabel className="affiliate-form__label">Tell us about you</FormLabel>
                                    <FormControl>
                                        <Textarea
                                        className="affiliate-form__textarea"
                                        {...field}
                                        placeholder="Type here"
                                    />
                                    </FormControl>
                                    <FormMessage className="shad-form-message"/>
                                </FormItem>
                            )}
                        />
                        <Button label="Submit" className="w-full text-xl"/>
                    </div>   
                </form>
            </Form>
        </div>
    )
};

export default CompleteSignUpForm;