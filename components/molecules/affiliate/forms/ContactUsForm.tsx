"use client";
import React, { useEffect, useRef } from "react";
import { useState } from "react";
import Image from "next/image";
import { z } from "zod";
import emailjs from "emailjs-com";
import Button from "@/components/atoms/button";
import { Input } from "@/components/ui/input";
import { CircleArrowLeft, Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";
import {useFormik} from "formik";
import {Textarea} from "@/components/ui/textarea";



const SignUpFormSchema = z.object({
    firstname: z.string().min(2, "First Name is required"),
    lastname: z.string().min(2, "Last Name is required"),
    phone: z.string().min(2, "Phone number is required"),
    email: z.string().email("Invalid email"),
    subject: z.string().min(2, "subject is required"),
    message: z.string().min(2, "message is required"),
}) as any;

const validate = (values: any) => {
    const result = SignUpFormSchema.safeParse(values);
    if (!result.success) {
        return result.error.flatten().fieldErrors; // Returns errors in Formik format
    }
    return {}; // No errors
};

const ContactUsForm = () => {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const serviceID="default_service"
    const templateID = "Nuxalle.Inc"
    const user_id = "Iz_fclKG4ltd1XLtf"
    console.log(serviceID, templateID, user_id, "env")

    const formik = useFormik({
        initialValues: {
            firstname: "",
            lastname: "",
            email: "",
            phone:"",
            subject:"",
            message:"",

        },
        validate,
        onSubmit: async (values:any) => {
            setLoading(true);
            setMessage("");
            setError("");
            const templateParams:any = {
                firstname:values.firstname,
                    lastname:values.lastname,
                    email:values.email,
                    phone:values.phone,
                    subject:values.subject,
                    message:values.message,
            };
            try {
                const response = await emailjs.send(serviceID, templateID, templateParams, user_id);
                if (response.status === 200) {
                    setMessage("Your message has been sent successfully!");
                    formik.resetForm();
                    setTimeout(() => setMessage(""), 2000);
                } else {
                    setError("Failed to send message. Please try again.");
                    setTimeout(() => setError(""), 2000);
                }
            } catch (error) {
                setError("Something went wrong. Please try again.");
                setTimeout(() => setError(""), 2000);
            } finally {
                setLoading(false);
            }
        },
    });

    return (
        <div className="lg:py-10 w-full p-6 lg:m-6 ">
            <div className="auth-form">
                <div className="flex justify-between font-semibold text-sm md:text-base text-[#667085]">
                    {/*<div className="space-x-1.5 flex items-center cursor-pointer" onClick={() => router.back()}>*/}
                    {/*    <CircleArrowLeft/>*/}
                    {/*    <span>Go back</span>*/}
                    {/*</div>*/}

                </div>

                {/*<h1 className="text-primary font-bold text-xl sm:text-3xl my-6 lg:my-16">Schedule a consultation with Us</h1>*/}

                <div className="space-y-6 w-full mt-6">
                    {/* Name Fields */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="affiliate-form__label">First Name</label>
                            <Input
                                type="text"
                                name="firstname"
                                placeholder="First Name"
                                className="affiliate-form__input"
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                value={formik.values.firstname}
                            />
                            {formik.errors.firstname && formik.touched.firstname && (
                                <p className="text-red-500 text-sm">{String(formik.errors.firstname)}</p>
                            )}
                        </div>

                        <div>
                            <label className="affiliate-form__label">Last Name</label>
                            <Input
                                type="text"
                                name="lastname"
                                placeholder="Last Name"
                                className="affiliate-form__input"
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                value={formik.values.lastname}
                            />
                            {formik.errors.lastname && formik.touched.lastname && (
                                <p className="text-red-500 text-sm">{String(formik.errors.lastname)}</p>
                            )}
                        </div>
                    </div>

                    {/* Contact Fields */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="affiliate-form__label">Email</label>
                            <Input
                                type="email"
                                name="email"
                                placeholder="Email"
                                className="affiliate-form__input"
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                value={formik.values.email}
                            />
                            {formik.errors.email && formik.touched.email && (
                                <p className="text-red-500 text-sm">{String(formik.errors.email)}</p>
                            )}
                        </div>

                        <div>
                            <label className="affiliate-form__label">Phone Number</label>
                            <Input
                                type="tel"
                                name="phone"
                                placeholder="Phone Number"
                                className="affiliate-form__input"
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                value={formik.values.phone}
                            />
                            {formik.errors.phone && formik.touched.phone && (
                                <p className="text-red-500 text-sm">{String(formik.errors.phone)}</p>
                            )}
                        </div>
                    </div>

                    {/* Subject */}
                    <div>
                        <label className="affiliate-form__label">Subject</label>
                        <Input
                            type="text"
                            name="subject"
                            placeholder="Subject"
                            className="affiliate-form__input"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.subject}
                        />
                        {formik.errors.subject && formik.touched.subject && (
                            <p className="text-red-500 text-sm">{String(formik.errors.subject)}</p>
                        )}
                    </div>

                    {/* Message */}
                    <div>
                        <label className="affiliate-form__label">Message</label>
                        <Textarea
                            rows={5}
                            name="message"
                            placeholder="Your Message..."
                            className="affiliate-form__input"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.message}
                        />
                        {formik.errors.message && formik.touched.message && (
                            <p className="text-red-500 text-sm">{String(formik.errors.message)}</p>
                        )}
                    </div>

                    {/* Submit Button */}
                    <div className="flex justify-end">
                        <Button
                            type="submit"
                            onClick={formik.handleSubmit}
                            className="w-full sm:w-auto text-base md:text-sm flex items-center justify-center"
                            disabled={loading}
                        >
                            {loading ? "Please wait..." : "Send Message"}
                            {loading && (
                                <Image
                                    src="/assets/loader.svg"
                                    alt="Loading..."
                                    width={22}
                                    height={22}
                                    className="ml-2 animate-spin"
                                />
                            )}
                        </Button>
                    </div>

                    {/* Success/Error Messages */}
                    {message && <p className="text-green-600 text-sm mt-2 font-bold">{message}</p>}
                    {error && <p className="text-red-500 text-sm mt-2 font-bold">{error}</p>}
                </div>

            </div>
        </div>
    );
};

export default ContactUsForm;
