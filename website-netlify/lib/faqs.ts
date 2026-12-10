import { business, fullAddress } from "./business";

export interface Faq {
  question: string;
  answer: string;
}

export const faqs: Faq[] = [
  {
    question: "Where are you located?",
    answer: `We are in Calgary, Alberta, at ${fullAddress}. Please contact us before you come by so we can arrange a time and make sure the vehicle you want to see is ready for you.`,
  },
  {
    question: "How can I enquire about a vehicle?",
    answer: `Call us at ${business.phone}, email ${business.email}, or message us on WhatsApp or Instagram (${business.instagramHandle}). Every vehicle page also has call and email buttons that include the vehicle's details for you.`,
  },
  {
    question: "Are all listed vehicles currently available?",
    answer:
      "No. Every listing shows a status. Vehicles marked Available can be viewed and bought now. Vehicles marked Coming Soon are not available for sale yet.",
  },
  {
    question: "What does Coming Soon mean?",
    answer:
      "Coming Soon means we expect to offer the vehicle but it is not ready for sale yet. Its photos, details and price may still change. You are welcome to contact us to ask about expected availability.",
  },
  {
    question: "What does rebuilt status mean?",
    answer:
      "Rebuilt status generally means a vehicle was previously branded as salvage and was later repaired and approved to go back on the road under provincial rules. It stays part of the vehicle's history. Where we know a vehicle has rebuilt status, we say so on its listing. If a listing says the title status is to be confirmed, ask us and we will share the vehicle history and details we have.",
  },
  {
    question: "Can I arrange a vehicle viewing?",
    answer:
      "Yes. Contact us about the vehicle you are interested in and we will arrange a time for you to see it in person and go over the documentation we have for it.",
  },
  {
    question: "Do you offer financing?",
    answer:
      "We do not provide financing approval and we cannot guarantee that a loan will be available. If you need financing, we encourage you to explore your options independently, for example with your own bank or credit union. The payment estimator on our vehicle pages is for illustration only.",
  },
  {
    question: "Can I contact you about sourcing a vehicle?",
    answer:
      "Yes. If you do not see what you need, tell us what you are looking for and what you can comfortably spend. We will let you know if we can help. We cannot promise to find a specific vehicle.",
  },
  {
    question: "Are vehicle prices in Canadian dollars?",
    answer:
      "Yes. All prices on this website are in Canadian dollars (CAD). Where a price is not final, the listing says \"Price to be confirmed\" instead of showing an amount.",
  },
  {
    question: "How can I contact Maxton Autoz?",
    answer: `Phone: ${business.phone}. Email: ${business.email}. Instagram: ${business.instagramHandle}. You can also message us on WhatsApp or use the enquiry form on our Contact page.`,
  },
];
