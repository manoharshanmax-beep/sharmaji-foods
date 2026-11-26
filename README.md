# Sharmaji Foods

The family catering site uses HTML5, CSS and vanilla JavaScript. A serverless Worker serves the pages, calculates final estimates and saves advance booking requests in the bookings table. A booking request requires follow-up by the kitchen.

## Open the website
Extract the ZIP and double-click index.html in the Sharmaji-Foods folder. Keep the public folder next to it for photos, styles and scripts. Browse the menu, change language and try the cart directly. Place Order opens a prepared WhatsApp order to +91 9626750414. Tap Send in WhatsApp. Checkout retains the draft if you return from WhatsApp. Server-backed bookings use the server below. After changing frontend source, run node scripts/export-html.mjs to refresh the double-click pages.

## Run locally
Use Node.js 24. Run `npm run dev` and open http://localhost:5173. The local preview uses SQLite. Run `npm run build && npm test` to verify the site.

## Edit business details
Update `public/config.js` for rupee prices, delivery fees, lead time, phone, WhatsApp, email, pickup address, delivery areas and approved reviews. Use the country code on phone numbers. Choose one category per order. Plain or ghee chapati orders start at 15 pieces with one free sabji. Paratha orders require at least five pieces of a single variety and include tomato chutney. The existing delivery estimate is ₹40. Set samplePrices to false after entering the family's rates. An empty service-area list allows the kitchen to confirm coverage for each request. Reviews accept a customer name and text in English, Tamil and Hindi. Rebuild and redeploy after edits.

## Receive requests
Owner access to the site's database viewer provides the bookings table. Each record contains the customer's contact information, event details, quantities, address, instructions, quoted prices and notification state. The date and time are in India Standard Time. Database records are private.

A configured WhatsApp number enables the receipt's WhatsApp button. The customer sends the prepared message from WhatsApp. To also send the kitchen an automatic SMS on each new request, configure TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_FROM and OWNER_SMS_NUMBER as private runtime variables. Use an SMS-enabled sender authorized for the destination. Keep credentials out of public/config.js. Test with the owner's consent before customer launch. Accepted means the SMS provider accepted the request. Failed or unconfigured notifications leave the booking available in the database.

## Automatic WhatsApp notifications
For server-backed checkout set TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_WHATSAPP_FROM (approved sender) and TWILIO_WHATSAPP_CONTENT_SID (approved order notification template). The template takes {{1}} for the reference and {{2}} for the single-line order summary. Delivery goes to the business WhatsApp number in public/config.js. Checkout opens the customer’s WhatsApp draft after the server validates the request. Optional owner notifications are independent of the customer sending the draft.

## Vercel
Import this folder as the project root. The included vercel.json builds static pages into site-output and exposes api/orders.js as the order-draft function. This deployment validates the customer's fields, quantities, free selection and prices on the server. It returns a priced draft for WhatsApp without storing the customer's details. Only sending the draft in WhatsApp contacts the kitchen. The SQLite/Worker path above remains available for the original database-backed workflow.

## Menu maintenance
Product records in public/config.js hold names, descriptions, ingredients and serving categories. Text arrays use English, Tamil and Hindi in that order. The premium dishes are separately priced on every order. Regular extra charges apply once per different variety. Photos are illustrative, and text describes traditional dishes. The kitchen should confirm its recipes, allergens (including shared equipment), spice levels and portion sizes before publishing. Update the records to reflect those confirmations. Open the website through a local HTTP server for reliable cart storage across browsers.

## Menu configuration and delivery

Bujji uses the supplied food photograph. Its price is ₹50 per portion in public/config.js. The server calculates the bill from this catalog. Older mixed carts require a fresh category choice.

Checkout uses OpenFreeMap Liberty vector tiles, with MapLibre GL JS bundled locally. The public OpenFreeMap service needs no API key, domain allowlist or customer account. Its attribution is displayed on the map. HTTPS is required for device location (localhost also works). Permissions are controlled by the customer's browser. Vercel serves HTTPS. No provider credentials need to be added for this configuration.

Address search runs on explicit submission through Nominatim. Confirming a pin requests a suggested address that the customer can edit. Map and geocoding endpoints are configurable in public/config.js. Manual delivery addresses remain available during outages or permission denial. The WhatsApp draft shares only the confirmed pin.

Booking starts tomorrow in Asia/Kolkata with at least 12 hours of preparation. Half-hour slots run from 18:00 to 23:00 IST.
