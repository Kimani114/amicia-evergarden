/*
 * ============================================================
 *  SITE SETTINGS: edit this file to change store details.
 * ============================================================
 *
 *  STRIPE PAYMENT LINKS
 *  1. In Stripe go to Product catalog > + Add product. Create one per bag
 *     ($650.00, one-time).
 *  2. Go to Payment Links > + New, pick the product, and under
 *     "After payment" choose "Don't show confirmation page" and redirect to
 *     https://amiciaevergarden.com/thank-you
 *     Turn on "Collect customers' addresses" (shipping) and
 *     "Allow customers to adjust quantity".
 *  3. Paste each link (https://buy.stripe.com/...) below.
 *  Until a link is pasted, the button opens an email to the store instead.
 *
 *  CONTACT FORM + NEWSLETTER
 *  GitHub Pages can't send email by itself. Create a free form at
 *  https://formspree.io, then paste its endpoint (https://formspree.io/f/xxxx)
 *  below. Until then, the contact form opens the visitor's email app.
 */
window.SITE = {
  name: "Amicia Evergarden",
  email: "amiciaevergarden@outlook.com",
  phone: "862.262.4602",
  location: "Paterson, NJ",

  stripeLinks: {
    "the-inzio-in-black": "https://buy.stripe.com/14AdR9dmH4Ll43k6k26g807",
    "the-inzio-in-red": "https://buy.stripe.com/4gM00jgyT3HharIeQy6g808"   // The Inizio In Griege (Shopify kept its old "red" address)
  },

  formEndpoint: "",             // e.g. "https://formspree.io/f/abcd1234"

  // Optional: Stripe customer portal login link, so customers can see past
  // orders from the Account page (Stripe: Settings > Billing > Customer portal).
  accountUrl: "",               // e.g. "https://billing.stripe.com/p/login/abc123"

  social: {
    instagram: "",              // e.g. "https://instagram.com/amiciaevergarden"
    tiktok: ""                  // e.g. "https://tiktok.com/@amiciaevergarden"
  }
};
