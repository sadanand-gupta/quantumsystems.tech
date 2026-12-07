import { business } from "@/data/business";

/** wa.me link with a pre-filled message. Number has no "+" as wa.me requires. */
export const whatsappLink = (message = "Hello Quantum Systems, I would like to enquire about your services.") =>
  `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;

export const serviceMessage = (service: string) => `Hello Quantum Systems, I would like to enquire about ${service}.`;

export const productMessage = (product: string) =>
  `Hello Quantum Systems, I would like to enquire about availability of ${product}.`;

export const telLink = (tel: string = business.phones.primary.tel) => `tel:${tel}`;
