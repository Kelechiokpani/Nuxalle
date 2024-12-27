"use client";

import { useState } from "react";
import Image from "next/image";
import axios from "axios";
import { z } from "zod";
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
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { CircleArrowLeft } from "lucide-react";
import SuccessModal from "@/components/molecules/affiliate/forms/SuccessModal";
import { CompleteFormValidation } from "@/lib/validation";
import { useRouter } from "nextjs-toploader/app";

const CompleteSignUpForm = () => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const initialDataString =
    typeof sessionStorage !== "undefined"
      ? sessionStorage.getItem("initialData")
      : "";
  const initialData = initialDataString ? JSON.parse(initialDataString) : null;

  const form = useForm<z.infer<typeof CompleteFormValidation>>({
    resolver: zodResolver(CompleteFormValidation),
    defaultValues: {
      phoneNumber: "",
      country: "",
      city: "",
      message: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof CompleteFormValidation>) => {
    setIsLoading(true);
    setErrorMessage("");

    const completeData = {
      ...initialData,
      phone_number: values.phoneNumber,
      country: values.country,
      city: values.city,
      bio: values.message,
    };

    console.log(completeData);

    try {
      const response = await axios.post("/api/register", completeData);

      if (response.status === 201) {
        console.log(`Registration successful`);
        setIsOpen(true);
        form.reset();

        sessionStorage.removeItem("initialData");
      } else {
        setErrorMessage("Failed to register account. Please try again.");
      }
    } catch {
      console.log("Registration failed");
      setErrorMessage("Failed to complete registration. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="lg:py-10 w-full">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="auth-form">
          <div className="flex justify-between font-semibold text-sm md:text-base text-[#667085]">
            <div
              className="flex-1 space-x-1.5 flex items-center cursor-pointer"
              onClick={() => router.back()}
            >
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
                <FormItem>
                  <FormLabel className="affiliate-form__label">
                    Phone Number
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Phone Number"
                      className="affiliate-form__input"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="shad-form-message" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="country"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="affiliate-form__label">
                    Country
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Country"
                      className="affiliate-form__input"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="shad-form-message" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="city"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="affiliate-form__label">City</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="City"
                      className="affiliate-form__input"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="shad-form-message" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="affiliate-form__label">
                    Message
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Message"
                      className="affiliate-form__textarea"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="shad-form-message" />
                </FormItem>
              )}
            />
            <Button
              className="flex items-center justify-center w-full text-base md:text-xl"
              type="submit"
              disabled={isLoading}
            >
              <span>Complete Registration</span>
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
      </Form>
      <SuccessModal isOpen={isOpen} setIsOpen={setIsOpen} />
    </div>
  );
};

export default CompleteSignUpForm;
