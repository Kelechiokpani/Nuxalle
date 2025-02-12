"use client";

import { useEffect, useRef } from "react";

interface MailerLiteFormProps {
  formId: string;
}
declare global {
  interface Window {
    ml?: (...args: any[]) => void;
  }
}

export default function MailerLiteForm({ formId }: MailerLiteFormProps) {
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window.ml === "function") {
      window.ml("embedForm", formId, formRef.current);
    } else {
      console.error("MailerLite script not loaded.");
    }
  }, [formId]);

  return <div className="ml-embedded" data-form={formId} ref={formRef} />;
}
