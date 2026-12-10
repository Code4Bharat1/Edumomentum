// Contact details used across the site. Change them here only.
export const EMAIL = "nexcorealliance@gmail.com";
export const PHONE = "+91 99208 92689";
export const PHONE_HREF = "tel:+919920892689";

export const whatsapp = (text = "Hello! I'd like to know more about Edu-Momentum.") =>
  `https://wa.me/919920892689?text=${encodeURIComponent(text)}`;

export const policies = [
  { label: "About", href: "/policies/about" },
  { label: "Contact", href: "/policies/contact" },
  { label: "Terms and Conditions", href: "/policies/termsandcondition" },
  { label: "Privacy Policy", href: "/policies/privacy" },
  { label: "Product Pricing", href: "/policies/product-pricing" },
  { label: "Delivery Policy", href: "/policies/delivery-policy" },
  { label: "Cancellation Policy", href: "/policies/cancellation-policy" },
  { label: "Refund Policy", href: "/policies/refund-policy" },
];
