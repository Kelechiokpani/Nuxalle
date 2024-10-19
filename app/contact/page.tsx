"use client";

import { z } from "zod"
import PageLayout from '@/components/layouts/page-layout'
import { icons } from "@/public/assets/icons";

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form";
import Button from "@/components/atoms/button"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

const { call, location, mail, x, facebook, instagram, linkedIn } = icons;

interface IconTextProps {
  icon: React.ReactNode;  
  text: React.ReactNode;           
}

const IconText: React.FC<IconTextProps> = ({ icon, text }) => {
  return (
    <div className="flex items-center text-white mb-10 pb-5 space-x-8">
      <span className="text-2xl">{icon}</span>
      <span className="text-base">{text}</span>
    </div>
  );
};

const formSchema = z.object({
    firstname: z.string(), 
    lastname: z.string(),
    email: z.string().email(),
    phonenumber: z.string(),
    subject: z.string(),
    message: z.string(),
})

export default function Page() {
    // 1. Define your form.
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
        firstname: "",
        lastname: "",
        email: "",
        phonenumber: "",
        subject: "",
        message: "",
    },
  })
 
  // 2. Define a submit handler.
  function onSubmit(values: z.infer<typeof formSchema>) {
    // Do something with the form values.
    // ✅ This will be type-safe and validated.
    console.log(values)
  }
  return (
    <PageLayout
        header={{
        title: "Contact Us",  
        sub_title: "Want to make an inquiry? Our customer service team is always ready to address your questions or receive your feedback."
      }}
    >
        <div className='p-20'>
            <section className="pb-8">
                <div className="container">
                    <div className="relative flex flex-col md:flex-row bg-white rounded-[10px] shadow-[0px_0px_60px_30px_rgba(0,0,0,0.031)] border">
                        <div className="relative bg-dark flex flex-col text-white w-[46%] rounded-[10px] py-8 m-2 px-12 after:absolute after:w-[138px] after:h-[138px] after:rounded-full after:bg-[#484848]/50 after:bottom-20 after:right-16">
                            <div className="pb-10 pt-4 mb-10">
                                <h2 className="font-bold text-[25px] leading-9 capitalize">contact information</h2>
                                <p className="font-normal text-base text-[#C9C9C9] mt-4">We are eager to hear from you</p>
                            </div>
                            
                            <div className="mb-16">
                                <IconText 
                                    icon={call}
                                    text="+234 123 456 7890" 
                                />
                                <IconText 
                                    icon={mail} 
                                    text={
                                        <a href="mailto:info@nuxalle.com" className="underline">
                                            info@nuxalle.com
                                        </a>
                                    }
                                />
                                <IconText 
                                    icon={location} 
                                    text="Nigeria" 
                                />
                            </div>
                            
                            <div className="flex space-x-10 mt-8 mb-10">
                                <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer">
                                    {linkedIn}
                                </a>
                                <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">
                                    {facebook}
                                </a>
                                <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
                                    {x}
                                </a>
                                <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
                                    {instagram}
                                </a>
                            </div>
                        </div>
                        
                        <div className="flex-1 pt-12 px-10 relative after:bg-[url('/assets/letter_send.png')] after:absolute after:bottom-0 after:left-32 after:right-0 after:h-40 after:bg-no-repeat after:bg-contain">
                            <Form {...form}>
                              <form onSubmit={form.handleSubmit(onSubmit)}>
                              
                                <div className="flex gap-6 mb-10">
                                    <FormField
                                      control={form.control}
                                      name="firstname"
                                      render={({ field }) => (
                                        <FormItem className="flex-1">
                                          <FormLabel className="form-label">First Name</FormLabel>
                                          <FormControl>
                                            <Input type="text" className="form-input" {...field} />
                                          </FormControl>
                                          <FormMessage />
                                        </FormItem>
                                      )}
                                    />
                                    
                                    <FormField
                                      control={form.control}
                                      name="lastname"
                                      render={({ field }) => (
                                        <FormItem className="flex-1">
                                          <FormLabel className="form-label">Last Name</FormLabel>
                                          <FormControl>
                                            <Input type="text" className="form-input" {...field} />
                                          </FormControl>
                                          <FormMessage />
                                        </FormItem>
                                      )}
                                    />
                                </div>
                                
                                <div className="flex gap-6 mb-10">
                                    <FormField
                                      control={form.control}
                                      name="email"
                                      render={({ field }) => (
                                        <FormItem className="flex-1">
                                          <FormLabel className="form-label">Email</FormLabel>
                                          <FormControl>
                                            <Input type="email" className="form-input" {...field} />
                                          </FormControl>
                                          <FormMessage />
                                        </FormItem>
                                      )}
                                    />
                                    <FormField
                                      control={form.control}
                                      name="phonenumber"
                                      render={({ field }) => (
                                        <FormItem className="flex-1">
                                          <FormLabel className="form-label">Phone Number</FormLabel>
                                          <FormControl>
                                            <Input type="text" className="form-input" {...field} />
                                          </FormControl>
                                          <FormMessage />
                                        </FormItem>
                                      )}
                                    />
                                </div>
                                
                                <div className="flex gap-6 mb-10">
                                    <FormField
                                      control={form.control}
                                      name="subject"
                                      render={({ field }) => (
                                        <FormItem className="flex-1">
                                          <FormLabel className="form-label">Subject</FormLabel>
                                          <FormControl>
                                            <Textarea  
                                                className="form-textarea" {...field} 
                                                placeholder="Write your message.."
                                            />
                                          </FormControl>
                                          <FormMessage />
                                        </FormItem>
                                      )}
                                    />
                                </div>
                                
                                <div className="flex gap-6 mb-10">
                                    <FormField
                                      control={form.control}
                                      name="message"
                                      render={({ field }) => (
                                        <FormItem className="flex-1">
                                          <FormLabel className="form-label">Message</FormLabel>
                                          <FormControl>
                                            <Textarea  
                                                className="form-textarea" {...field} 
                                                placeholder="Write your message.."
                                            />
                                          </FormControl>
                                          <FormMessage />
                                        </FormItem>
                                      )}
                                    />
                                </div>
                                
                                <div className="inline-flex justify-end w-full">
                                    <Button label="Send Message" className="h-16"/>
                                </div>
                              </form>
                            </Form>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    </PageLayout>
  )
}
