"use client";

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
