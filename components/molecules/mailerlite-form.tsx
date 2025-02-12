"use client";

import { useEffect, useRef } from "react";

interface MailerLiteFormProps {
  formId: string;
}

declare global {
  interface Window {
    ml: (command: string, ...args: any[]) => void;
  }
}

export default function MailerLiteForm({ formId }: MailerLiteFormProps) {
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (formRef.current) {
      window.ml("account", "1327222");
      window.ml("embedForm", formId, formRef.current);
    }
  }, [formId]);

  return <div ref={formRef} />;
}
