"use client";

import { z } from "zod";
import PageLayout from "@/components/layouts/page-layout";
import { icons } from "@/public/assets/icons";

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
import { Textarea } from "@/components/ui/textarea";
import ContactUsForm from "@/components/molecules/affiliate/forms/ContactUsForm";
import React from "react";

type Runtime = "nodejs" | "edge";
export const runtime: Runtime = "edge"

const { call, mail, x, facebook, tiktok, instagram, linkedIn } = icons;

interface IconTextProps {
  icon: React.ReactNode;
  text: React.ReactNode;
}

const IconText: React.FC<IconTextProps> = ({ icon, text }) => {
  return (
    <div className="relative z-10 flex items-center text-white mb-10 pb-5 space-x-8">
      <span className="text-2xl">{icon}</span>
      <span className="text-base sm:text-[24px] lg:text-base">{text}</span>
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
});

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
  });

  // 2. Define a submit handler.
  function onSubmit(values: z.infer<typeof formSchema>) {
    // Do something with the form values.
    // ✅ This will be type-safe and validated.
    console.log(values);
  }
  return (
    <PageLayout
      header={{
        title: "Contact Us",
        sub_title:
          "Want to make an inquiry? Our customer service team is always ready to address your questions or receive your feedback.",
      }}
    >
      <section className="py-10 lg:py-28">
        <div className="container">
          <div className="relative flex flex-col lg:flex-row bg-white rounded-[10px] shadow-[0px_0px_60px_30px_rgba(0,0,0,0.031)] px-2.5 pt-6 lg:py-2">
            <div className="relative bg-dark flex flex-col sm:justify-center sm:items-center lg:justify-start lg:items-start text-white w-full lg:w-[46%] rounded-[10px] py-8 px-4 lg:px-12 after:absolute after:w-[138px] after:h-[138px] after:rounded-full after:bg-[#484848]/50 after:bottom-20 after:right-12 lg:after:right-16">
              <div className="pb-10 pt-4 mb-6 lg:mb-10 text-center lg:text-start">
                <h2 className="font-[600] text-[28px] sm:text-3xl leading-9 capitalize">
                  contact information
                </h2>
                <p className="font-normal text-sm sm:text-base text-[#C9C9C9] mt-4">
                  We are eager to hear from you
                </p>
              </div>

              <div className="mb-4 lg:mb-16">
                <a href="https://wa.link/eoivj7" target="_blank">
                  <IconText icon={call} text="+234 811 414 4551" />
                </a>
                <IconText
                  icon={mail}
                  text={
                    <a href="mailto:info@nuxalle.com" className="underline">
                      info@nuxalle.com
                    </a>
                  }
                />
                {/* <IconText icon={location} text="Nigeria" /> */}
              </div>

              <div className="relative z-10 flex space-x-10 sm:hidden lg:flex lg:mt-8 mb-10">
                <a
                  href="https://www.linkedin.com/company/nuxalle/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {linkedIn}
                </a>
                <a
                  href="https://www.tiktok.com/@nuxalle"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {tiktok}
                </a>
                <a
                  href="https://web.facebook.com/nuxalle"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {facebook}
                </a>
                <a
                  href="https://x.com/nuxalle"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {x}
                </a>
                <a
                  href="https://www.instagram.com/nuxalle/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {instagram}
                </a>
              </div>
            </div>
            <ContactUsForm/>
            {/*<div className="w-full lg:flex-1 pt-12 px-2 lg:px-10 relative">*/}
            {/*  <Form {...form}>*/}
            {/*    <form onSubmit={form.handleSubmit(onSubmit)}>*/}
            {/*      <div className="flex flex-col sm:flex-row gap-6 mb-10">*/}
            {/*        <FormField*/}
            {/*          control={form.control}*/}
            {/*          name="firstname"*/}
            {/*          render={({ field }) => (*/}
            {/*            <FormItem className="flex-1">*/}
            {/*              <FormLabel className="form-label">*/}
            {/*                First Name*/}
            {/*              </FormLabel>*/}
            {/*              <FormControl>*/}
            {/*                <Input*/}
            {/*                  type="text"*/}
            {/*                  className="form-input"*/}
            {/*                  {...field}*/}
            {/*                />*/}
            {/*              </FormControl>*/}
            {/*              <FormMessage />*/}
            {/*            </FormItem>*/}
            {/*          )}*/}
            {/*        />*/}

            {/*        <FormField*/}
            {/*          control={form.control}*/}
            {/*          name="lastname"*/}
            {/*          render={({ field }) => (*/}
            {/*            <FormItem className="flex-1">*/}
            {/*              <FormLabel className="form-label">*/}
            {/*                Last Name*/}
            {/*              </FormLabel>*/}
            {/*              <FormControl>*/}
            {/*                <Input*/}
            {/*                  type="text"*/}
            {/*                  className="form-input"*/}
            {/*                  {...field}*/}
            {/*                />*/}
            {/*              </FormControl>*/}
            {/*              <FormMessage />*/}
            {/*            </FormItem>*/}
            {/*          )}*/}
            {/*        />*/}
            {/*      </div>*/}

            {/*      <div className="flex flex-col sm:flex-row gap-6 mb-10">*/}
            {/*        <FormField*/}
            {/*          control={form.control}*/}
            {/*          name="email"*/}
            {/*          render={({ field }) => (*/}
            {/*            <FormItem className="flex-1">*/}
            {/*              <FormLabel className="form-label">Email</FormLabel>*/}
            {/*              <FormControl>*/}
            {/*                <Input*/}
            {/*                  type="email"*/}
            {/*                  className="form-input"*/}
            {/*                  {...field}*/}
            {/*                />*/}
            {/*              </FormControl>*/}
            {/*              <FormMessage />*/}
            {/*            </FormItem>*/}
            {/*          )}*/}
            {/*        />*/}
            {/*        <FormField*/}
            {/*          control={form.control}*/}
            {/*          name="phonenumber"*/}
            {/*          render={({ field }) => (*/}
            {/*            <FormItem className="flex-1">*/}
            {/*              <FormLabel className="form-label">*/}
            {/*                Phone Number*/}
            {/*              </FormLabel>*/}
            {/*              <FormControl>*/}
            {/*                <Input*/}
            {/*                  type="text"*/}
            {/*                  className="form-input"*/}
            {/*                  {...field}*/}
            {/*                />*/}
            {/*              </FormControl>*/}
            {/*              <FormMessage />*/}
            {/*            </FormItem>*/}
            {/*          )}*/}
            {/*        />*/}
            {/*      </div>*/}

            {/*      <div className="flex gap-6 mb-10">*/}
            {/*        <FormField*/}
            {/*          control={form.control}*/}
            {/*          name="subject"*/}
            {/*          render={({ field }) => (*/}
            {/*            <FormItem className="flex-1">*/}
            {/*              <FormLabel className="form-label">Subject</FormLabel>*/}
            {/*              <FormControl>*/}
            {/*                <Textarea*/}
            {/*                  className="form-textarea"*/}
            {/*                  {...field}*/}
            {/*                  placeholder="Write your message.."*/}
            {/*                />*/}
            {/*              </FormControl>*/}
            {/*              <FormMessage />*/}
            {/*            </FormItem>*/}
            {/*          )}*/}
            {/*        />*/}
            {/*      </div>*/}

            {/*      <div className="flex gap-6 mb-10">*/}
            {/*        <FormField*/}
            {/*          control={form.control}*/}
            {/*          name="message"*/}
            {/*          render={({ field }) => (*/}
            {/*            <FormItem className="flex-1">*/}
            {/*              <FormLabel className="form-label">Message</FormLabel>*/}
            {/*              <FormControl>*/}
            {/*                <Textarea*/}
            {/*                  className="form-textarea"*/}
            {/*                  {...field}*/}
            {/*                  placeholder="Write your message.."*/}
            {/*                />*/}
            {/*              </FormControl>*/}
            {/*              <FormMessage />*/}
            {/*            </FormItem>*/}
            {/*          )}*/}
            {/*        />*/}
            {/*      </div>*/}

            {/*      <div className="inline-flex justify-end w-full mt-6">*/}
            {/*        <Button label="Send Message" className="lg:h-16" />*/}
            {/*      </div>*/}
            {/*      <div className="bg-[url('/assets/letter_send.png')] bg-no-repeat bg-contain bg-bottom h-20 mr-32 sm:mr-16 lg:mr-4 lg:h-32"></div>*/}
            {/*    </form>*/}
            {/*  </Form>*/}
            {/*</div>*/}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
