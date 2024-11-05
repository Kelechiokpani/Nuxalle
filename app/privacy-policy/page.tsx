import React from "react";
import Footer from "@/components/organisms/footer";
import { icons } from "@/public/assets/icons";
import Logo from "@/components/atoms/logo";
import PageLayout from "@/components/layouts/page-layout";

export default function Page() {
  return (
    <PageLayout
      header={{
        title: "Terms & Conditions",
        sub_title:"   Welcome to Nuxalle! These Terms and Conditions govern your use  our website and services. By accessing or using our services, you agree to comply with and be bound by these Terms."
      }}
    >
      <main className="py-10">
        {/* Terms and Conditions */}
        {/* Header */}

        {/* Body */}
        <section className="container">
          {/* <div className="text-center mb-10">
            <h1 className="font-bold mb-3 text-[40px] md:text-[50px]">
              Terms & Conditions
            </h1>
            <p>
              Welcome to Nuxalle! These Terms and Conditions govern your use of
              our website and services. By accessing or using our services, you
              agree to comply with and be bound by these Terms.
            </p>
          </div> */}
          {/*  */}

          <div>
            <h3 className="font-bold text-xl mb-5">Acceptance of Terms</h3>
            <p className=" mb-10">
              By using our services, you confirm that you accept these Terms and
              Conditions and that you agree to comply with them. If you do not
              agree with these terms, you must not use our services.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-xl mb-5">Changes to Terms</h3>
            <p className="mb-10 ">
              We reserve the right to modify these Terms at any time. Any
              changes will be effective immediately upon posting the revised
              Terms on our website. Your continued use of our services after any
              changes constitutes acceptance of the new Terms.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-xl mb-5">Intellectual Property</h3>

            <ul className="mb-10  list-disc list-inside ">
              <li>
                You agree to use our services for lawful purposes and in a way
                that does not infringe the rights of, restrict, or inhibit
                anyone else’s use of our services.
              </li>
              <li>
                You must not misuse our services by knowingly introducing
                viruses, trojans, worms, or other malicious software.
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-xl mb-5">Changes to Terms</h3>
            <p className="mb-10">
              All content, trademarks, and other intellectual property rights in
              our website and services are owned by Nuxalle or our licensors.
              You may not reproduce, distribute, or create derivative works
              without our express written permission.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-xl mb-5">Limitation of Liability</h3>
            <p className="mb-10">
              To the fullest extent permitted by law, Nuxalle shall not be
              liable for any indirect, incidental, or consequential damages
              arising from your use of our services. We do not guarantee that
              our services will be uninterrupted or error-free.
            </p>
          </div>
        </section>

        {/* Privacy Policy */}
        <section className="container">
          <div className="text-center mb-10">
            <h1 className="font-bold mb-3 text-[40px] md:text-[50px]">
              Privacy Policy
            </h1>
            <p>
              At Nuxalle, we value your privacy and are committed to protecting
              your personal information. This Privacy Policy outlines how we
              collect, use, disclose, and safeguard your information when you
              visit our website and use our services.
            </p>
          </div>
          {/*  */}

          <div>
            <h3 className="font-bold text-xl mb-5">Information We Collect</h3>
            <ul className="mb-10  list-disc list-inside ">
              <li>
                <b>Personal Information:</b> We may collect personal
                information, such as your name, email address, phone number, and
                company details when you register on our site, request
                information, or engage with our services.
              </li>
              <li>
                <b>Usage Data:</b> We may collect information about how you
                access and use our website, including your IP address, browser
                type, and pages visited.
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-xl mb-5">
              How We Use Your Information
            </h3>
            <div className="mb-10 ">
              <p className="my-3">
                Nuxalle uses the information we collect for the following
                purposes:
              </p>
              <ul className="mb-10  list-disc list-inside ">
                <li>To provide and maintain our services.</li>
                <li>
                  To communicate with you, including sending updates and
                  promotional materials.
                </li>
                <li>
                  To improve our website and services based on user feedback.
                </li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-xl mb-5">Sharing Your Information</h3>

            <p className=" mb-10">
              We do not sell, trade, or otherwise transfer your personal
              information to outside parties without your consent, except to
              trusted third parties who assist us in operating our website and
              conducting our business, as long as those parties agree to keep
              this information confidential.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-xl mb-5">Data Security</h3>
            <p className="mb-10">
              We implement a variety of security measures to maintain the safety
              of your personal information. However, please remember that no
              method of transmission over the Internet or electronic storage is
              100% secure, and we cannot guarantee its absolute security.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-xl mb-5">Your Rights</h3>
            <div className="mb-10 ">
              <p className="my-3">
                Depending on your location, you may have the following rights
                concerning your personal information:
              </p>
              <ul className="mb-10  list-disc list-inside ">
                <li>The right to access the information we hold about you.</li>
                <li>
                  The right to request correction of inaccurate information.
                </li>
                <li>
                  The right to request the deletion of your personal
                  information.
                </li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-xl mb-5">
              Changes To This Privacy Policy
            </h3>
            <p className="mb-10">
              We may update this Privacy Policy periodically. We will notify you
              about significant changes in the way we treat personal information
              by sending a notice to the primary email address specified in your
              account or by placing a prominent notice on our site.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-xl mb-5">Contact Us</h3>
            <p className="mb-10">
              If you have any questions about this Privacy Policy and our Terms
              and Conditions, please contact us at contact@nuxalle.com.
            </p>
          </div>
        </section>

        {/* Footer */}
      </main>
    </PageLayout>
  );
}
