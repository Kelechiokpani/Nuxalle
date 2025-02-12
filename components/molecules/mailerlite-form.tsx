"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

interface MailerLiteFormProps {
  formId: string;
}

declare global {
  interface Window {
    ml?: (...args: any[]) => void;
  }
}

export default function MailerLiteForm({ formId }: MailerLiteFormProps) {
  return (
    <div
      className="ml-embedded"
      data-form={formId}
      //   ref={formRef}
    />
  );
}
