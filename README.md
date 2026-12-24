# Sangita Snacks — `mh22.in`

Simple, mobile-friendly static e-commerce website for **Sangita Snacks** selling **Tea Powder** and **Maharashtrian Farasan** with direct **WhatsApp ordering**.

No build tools, databases, or paid themes required—just HTML, CSS, vanilla JavaScript, and a single configuration file for easy updates.

---

## Pages Included

- `index.html` — Homepage with hero banner, categories, featured products, ordering steps, and about section
- `shop.html` — Full product catalog with category filter (`All`, `Tea Powder`, `Maharashtrian Farasan`) and search
- `product.html` — Product detail page with pack sizes, quantity selector, add to cart, and direct WhatsApp enquiry
- `cart.html` — Shopping cart and WhatsApp checkout form with order message preview & copy button
- `about.html` — About Us page
- `contact.html` — Contact details and WhatsApp enquiry form
- `shipping.html` — Shipping & Delivery Policy
- `refunds.html` — Return & Refund Policy
- `privacy.html` — Privacy Policy
- `terms.html` — Terms & Conditions
- `404.html` — Friendly not-found page

---

## Before Launching (Replace Placeholders)

Open **`data/catalog.js`** (you can edit it directly inside GitHub's web editor by clicking the pencil icon) and update:

1. **Business & Contact Details (`contact` section):**
   - `whatsappNumber`: digits only with country code `91`, e.g. `"919876543210"`
   - `phoneDisplay`: formatted phone number, e.g. `"+91 98765 43210"`
   - `email`: your business email
   - `addressLine1` & `addressLine2`: your shop address and PIN code
   - `businessHours`: your actual opening hours
   - `fssaiNumber` (and optional `gstNumber`): your real license numbers (leave `""` to hide)
2. **Product Prices & Details (`products` array):**
   - Update every `price` (in INR, numbers only)
   - Update `ingredientsPlaceholder` and `shelfLifePlaceholder`
   - To add a new product: upload a square photo to `assets/images/` and copy the commented template at the bottom of `products`
   - To temporarily mark an item out of stock: set `inStock: false`
3. **Hide the Pre-Launch Sample Price Banner:**
   - Once real prices and details are entered, change `showSamplePriceNotice: true` to `false`
4. **Update Bracketed Placeholders in Text Pages:**
   - `about.html` — add your own short shop story
   - `shipping.html`, `refunds.html`, `privacy.html`, `terms.html` — update dates, delivery regions, timelines, and city/court jurisdiction
5. **Payment Status (PhonePe):**
   - `payments.phonePeActive` is intentionally set to `false`.
   - Do **not** show PhonePe as active until your PhonePe merchant account is officially approved.

---

## How to Publish on `mh22.in` (GitHub Pages)

This repository already includes a `CNAME` file containing `mh22.in`.

1. **Push this code to GitHub** (`https://github.com/PBNMH22/sangitasnacks`, branch `main`).
2. **Enable GitHub Pages:**
   - Open your repository on GitHub → **Settings** → **Pages**.
   - Under **Build and deployment** → **Source**, choose **Deploy from a branch**.
   - Select Branch: `main`, Folder: `/ (root)`, then click **Save**.
   - Under **Custom domain**, confirm it shows `mh22.in` (read from `CNAME`).
3. **Add DNS Records at your domain registrar** (where `mh22.in` was purchased):
   - Add **4 `A` records** pointing `@` (root domain) to GitHub Pages:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - Add **1 `CNAME` record** for `www`:
     - Host/Name: `www` → Value/Target: `pbnmh22.github.io`
   - Remove any conflicting old `A` or `AAAA` parking records on `@`.
4. **Enable HTTPS:**
   - Wait for DNS propagation (usually 15 minutes to a few hours).
   - Back in GitHub → **Settings** → **Pages**, tick **Enforce HTTPS** once the certificate is issued.
5. **Test live:**
   - Open `https://mh22.in` on mobile and desktop, add a pack to cart, and verify the WhatsApp order button opens with your real number and complete message.

---

## Updating Products Later

No coding setup is needed:
1. Open `https://github.com/PBNMH22/sangitasnacks/blob/main/data/catalog.js`
2. Click the **Edit (pencil)** button
3. Change any product name, pack size, price, or stock status
4. Click **Commit changes**
5. GitHub Pages automatically updates `https://mh22.in` within about 1–2 minutes.
