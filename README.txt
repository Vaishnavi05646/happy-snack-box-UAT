HAPPY SNACK BOX PWA — STARTER BUILD

Included:
- Responsive customer storefront
- Mini ₹129, Regular ₹169, Double ₹229
- Shopping cart and checkout form
- WhatsApp order handoff
- PWA manifest, service worker and install prompt
- Owner order-record screen with customer address/contact, order amount, delivery fee, delivery method, rider/service name and contact, and delivery status updates

IMPORTANT SETUP BEFORE PUBLISHING
1. Open app.js in a text editor.
2. Business WhatsApp number has been configured in app.js.
3. Owner PIN has been configured in app.js. This is a demo-only client-side PIN, not secure authentication.
4. Confirm product contents, prices, delivery area and business contact details.
5. Test the site on mobile using HTTPS after publishing.

LIMITATIONS / LIVE BUSINESS REQUIREMENTS
- WhatsApp order handoff is functional after the business number is configured.
- The order manager is a local demo: manually entered records are stored only in that browser/device. It does NOT automatically receive customer orders or sync across devices. After a WhatsApp order arrives, enter it in the owner panel and assign your own rider or a third-party service.
- Real shared order management requires a secure backend/database and owner authentication.
- UPI preference is not an online payment integration. To collect payments online, set up a merchant account with a payment gateway and integrate its hosted checkout. Do not store card details yourself.
- The website does not dispatch delivery riders or provide live GPS tracking. These require a delivery partner or additional backend integration.
- PWA installability requires HTTPS hosting (or localhost for testing). Free static hosting can be used for the initial launch.
- A custom domain such as happysnackbox.in must be purchased separately and connected via DNS.
- Before taking public food orders, check applicable FSSAI registration/licensing, local business, tax, privacy and consumer requirements.
