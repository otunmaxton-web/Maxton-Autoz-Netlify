import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { business, contactLinks, fullAddress } from "@/lib/business";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Maxton Autoz and Services Inc. handles the contact information you choose to share when you enquire about a vehicle.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Privacy"
        title="Privacy Policy"
        lead="Last updated: December 2026. This page explains, in plain language, what happens to the information you choose to share with us."
      />

      <section className="section">
        <div className="container-page prose-block max-w-3xl">
          <h2>Who we are</h2>
          <p>
            {business.name} is a used-car business located at {fullAddress}. This policy covers this website and
            the enquiries you send us.
          </p>

          <h2>Information you may choose to give us</h2>
          <p>
            You can browse this website without giving us any personal information. There are no accounts and no
            sign-in. If you contact us, you may choose to share:
          </p>
          <ul>
            <li>Your name.</li>
            <li>Your email address.</li>
            <li>Your phone number, if you would like us to call or message you.</li>
            <li>The vehicle you are interested in and the contents of your message.</li>
          </ul>

          <h2>Why we use your contact information</h2>
          <p>
            We use the contact information you give us to reply to your enquiry, answer your questions, arrange a
            vehicle viewing and, if you decide to buy a vehicle from us, to complete that purchase with you. We do
            not sell your contact information.
          </p>

          <h2>How email enquiries are handled</h2>
          <p>
            The enquiry form on this website does not send your details to a server and this website does not
            store them. When you submit the form, it opens your own email app with a message addressed to{" "}
            {business.email}. Nothing is sent to us until you press send in your email app.
          </p>
          <p>
            Once you send it, your message arrives in our email inbox like any other email. Messages you send us by
            phone, WhatsApp or Instagram are handled through those services, which have their own privacy policies.
          </p>

          <h2>No online payments</h2>
          <p>
            We do not take vehicle payments or deposits through this website. Purchases are discussed and completed
            with us directly.
          </p>

          <h2>No unnecessary financial information</h2>
          <p>
            We do not ask for banking details, credit card numbers or credit applications on this website. The
            monthly payment estimator on our vehicle pages runs entirely in your browser. The numbers you type into
            it are not collected, stored or sent to us. Please do not include sensitive financial information in an
            enquiry.
          </p>

          <h2>Website hosting and outside links</h2>
          <p>
            Like most websites, our hosting provider may keep standard technical logs, such as the address a page
            request came from and the type of browser used. This website also links to outside services, including
            Google Maps, WhatsApp, Instagram and Facebook. When you follow one of those links, that service's own
            privacy policy applies.
          </p>

          <h2>How long we keep enquiries</h2>
          <p>
            We keep enquiry emails and messages for as long as we need them to help you and to keep ordinary
            business records. You can ask us to delete the contact information you sent us.
          </p>

          <h2>Changes to this policy</h2>
          <p>
            If we change how we handle your information, we will update this page and the date at the top of it.
          </p>

          <h2>Privacy questions</h2>
          <p>
            If you have a question about your privacy, or you would like us to update or delete the contact
            information you have sent us, please contact us:
          </p>
          <ul>
            <li>
              Email:{" "}
              <a href={contactLinks.email} className="link">
                {business.email}
              </a>
            </li>
            <li>
              Phone:{" "}
              <a href={contactLinks.phone} className="link">
                {business.phone}
              </a>
            </li>
            <li>Mail: {business.name}, {fullAddress}</li>
          </ul>
        </div>
      </section>
    </>
  );
}
