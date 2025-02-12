"use client";

import { useEffect, useRef } from "react";

interface MailerLiteFormProps {
  formId: string;
}

declare global {
  interface Window {
    ml: (...args: any[]) => void;
  }
}

export default function MailerLiteForm({ formId }: MailerLiteFormProps) {
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let attempts = 0;
    const maxAttempts = 10;

    const initForm = () => {
      if (typeof window.ml === "function") {
        window.ml("embedForm", formId, formRef.current);
      } else if (attempts < maxAttempts) {
        attempts++;
        setTimeout(initForm, 500);
      } else {
        console.error("Failed to load MailerLite script");
      }
    };

    initForm();

    return () => {
      if (formRef.current) {
        formRef.current.innerHTML = "";
      }
    };
  }, [formId]);

  return <div className="ml-embedded" data-form={formId} ref={formRef} />;
}
