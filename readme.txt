=== Filecheck – Print Preflight & File Upload Validation for WooCommerce ===
Contributors: printapp
Tags: preflight, woocommerce, file upload, print, pdf
Requires at least: 5.0
Tested up to: 7.1
Requires PHP: 7.4
Stable tag: 1.0.8
License: GPLv2 or later
License URI: http://www.gnu.org/licenses/gpl-2.0.html

Customer file upload for WooCommerce that checks and fixes print artwork (DPI, CMYK, bleed, fonts) before Add to Cart. Preflight for print shops.

== Description ==

**Make every upload fit-for-purpose. Automatically.**

Eliminate prepress artwork errors before an order is ever placed. **Filecheck** embeds the lightweight, responsive **Filecheck Element** preflight widget directly on your WooCommerce product pages. Instead of back-and-forth emails about resolution, crop marks, and sizing, your customers get instant in-browser feedback on their PDF, PNG, or JPEG files — before they can buy.

Clean files pass straight through. Minor issues are auto-fixed. Genuine problems are flagged with a plain-language explanation and how to fix them — so the customer corrects their file themselves, before checkout, instead of your prepress team catching it after payment.

[Website](https://filecheck.io) | [Documentation](https://filecheck.io/docs/tutorials/wordpress-installation) | [Live Demos](https://filecheck.io/demos) | [Dashboard](https://admin.filecheck.io)

= What it checks =

Validation runs through the Filecheck cloud service against the workflow rules you configure:

* **Resolution (DPI)** – flags blurry, low-resolution graphics (e.g. below 300 DPI).
* **Bleed & safety margins** – ensures critical art won't get trimmed at the cutter.
* **Color space** – verifies CMYK vs. RGB compliance and converts color profiles.
* **Dimensions & aspect ratio** – confirms the file matches the selected product size.
* **Fonts & vectors** – detects missing or un-embedded fonts before they ruin a print run.
* **Page count & structure** – validates multi-page documents against your product spec.
* **Auto-corrections** – RGB→CMYK conversion, missing bleed, transparency flattening, EXIF stripping, and more, applied automatically where safe.

= How it works =

1. The customer opens a product page and the Filecheck Element renders inline (or as a dialog) next to your Add to Cart button.
2. They drop in their artwork. Filecheck inspects it in milliseconds and shows a per-file verdict: valid, auto-fixed, or rejected with a clear reason and a "how to fix" hint.
3. **Add to Cart stays disabled until every required file passes.** Once files pass, the widget enables checkout, shows print-ready proof thumbnails in the cart, and attaches a unique job ID to the order line item.
4. After checkout, store managers see the full preflight report on the WooCommerce order screen, and print-optimized production files are streamed into a protected folder on your server — ready for production.

= Built for print & custom product stores =

* **Reduce refunds and reprints** – prevent orders placed with un-printable artwork.
* **Cut prepress review time** – stop manually opening every uploaded file.
* **Fewer support tickets** – customers fix their own files with instant, specific feedback.
* **Seamless checkout** – dynamic client-side Add to Cart gating, no page reloads.
* **Visual soft-proofing** – customers approve color-converted or cropped previews before they buy, reducing disputes.
* **Secure production downloads** – outputs are streamed into a protected folder in your uploads directory, shielded from direct access.
* **Per-product control** – override the workflow, connector, or presentation mode (inline / dialog) on any product.
* **HPOS compatible** – works with WooCommerce High-Performance Order Storage.

= Works with your workflow =

Workflows are configured visually in the [Filecheck dashboard](https://admin.filecheck.io) — no code required. Advanced users can split multi-page documents, merge uploads, run ISO compliance checks (PDF/A, PDF/UA), and route standardized outputs to S3, Uploadcare, or FTP. The same workflows also power Filecheck's REST API for custom integrations.

**A Filecheck account is required** to use this plugin. Filecheck is a commercial software-as-a-service product. You can create an account with free test credits — no credit card required — and review pricing at [filecheck.io](https://filecheck.io).

== External services ==

This plugin connects to the Filecheck cloud service (operated by Filecheck) to validate customer file uploads and synchronize order data. It is required for the plugin to function. The plugin communicates with the following endpoints:

* **https://cdn.filecheck.io** - loads the Filecheck Element widget script on product pages. Your publishable key is included in the script URL.
* **https://api.filecheck.io** - the REST API used to verify your keys, list your workflows/connectors, sync orders, and retrieve job results and output files. Requests are authenticated with your secret key.

**Data sent to Filecheck:**

* When a customer uses the widget on a product page, their uploaded file(s) and the associated workflow/product identifiers are transmitted to Filecheck for validation.
* When an order containing a Filecheck item is placed or changes status, order details are sent to Filecheck, including: order ID and status, currency and totals, line items (product name, SKU, quantity, job ID), the customer's name, email, phone, and shipping address.

This data is sent at the moment a customer interacts with the widget and when orders are created or updated. By using this plugin you are sending the data described above to Filecheck.

For details on how Filecheck handles this data, see:

* Terms of Service: https://filecheck.io/terms
* Privacy Policy: https://filecheck.io/privacy

== Installation ==

= Minimum Requirements =
* WordPress 5.0 or greater
* PHP 7.4 or greater
* WooCommerce 4.0 or greater
* A Filecheck account ([filecheck.io](https://filecheck.io))

= Automatic Installation =
1. In your WordPress dashboard go to **Plugins > Add New**.
2. Search for `Filecheck`.
3. Click **Install Now**, then **Activate**.

= Manual Installation =
1. Upload the `filecheck` folder to `/wp-content/plugins/`.
2. Go to the **Plugins** screen and click **Activate** under **Filecheck**.

= Setup =
1. Open the **Filecheck** menu in the WordPress admin sidebar.
2. Enter your **Publishable Key** and **Secret Key** from your [Filecheck dashboard](https://admin.filecheck.io).
3. (Optional) Enter your **Agent ID**.
4. Click **Test Connection** to verify your keys.
5. Select your default workflow and click **Save Settings**.
6. (Optional) Override the workflow or connector per product from the **Filecheck** tab on the product edit screen.

== Frequently Asked Questions ==

= Do I need a Filecheck account? =
Yes. Filecheck is a commercial cloud service and the plugin requires valid API keys from your Filecheck account to operate. New accounts include free test credits so you can try it end-to-end before paying. See [filecheck.io](https://filecheck.io).

= Which file types can customers upload? =
PDF, PNG, and JPEG are the most common, and workflows can be configured for the formats your production accepts. The allowed types are shown to the customer directly in the upload widget.

= Can I use different validation rules per product? =
Yes. Set a global default workflow, then override the workflow, connector, and presentation mode (inline or dialog) per product from the **Filecheck** tab on the product edit screen. Selecting "None" disables Filecheck for that product.

= A product option changes the workflow. How do I make sure the customer gets a separate job? =
Call `window.filecheckWoo.setWorkflow('wf_...')` from the script that handles the option. It starts a new job for the new workflow and clears the previous one for guests and signed-in customers alike, so a file uploaded after the change is never added to a job approved under the old workflow. `window.filecheckWoo.reset()` starts a new job under the same workflow.

= Does it support mobile uploads? =
Yes. The Filecheck Element is fully responsive and works on iOS, Android, and tablets.

= Where are the high-res files saved? =
Uploads are processed on Filecheck's servers. When an order reaches processing or completed, the plugin streams the print-optimized output files back into a protected directory (`wp-content/uploads/filecheck-secure/`) that is not directly accessible.

= Will it conflict with other product option plugins? =
No. The widget uses a session-resume mechanism with an AJAX WooCommerce session fallback and does not modify native cart serialization, so it co-exists with customization editors.

= Does it work with High-Performance Order Storage (HPOS)? =
Yes. The plugin declares HPOS compatibility and the order metabox works on both classic and HPOS order screens.

= What happens if a file has a minor, fixable issue? =
Depending on your workflow rules, Filecheck can auto-correct common issues (RGB to CMYK conversion, missing bleed, transparency flattening) and mark the file "accepted with issues", or reject it with a plain-language explanation and fix instructions.

== Screenshots ==

1. Preflight Element embedded inline on the WooCommerce product page — Add to Cart unlocks when files pass.
2. Filecheck settings screen with credential configuration and connection test.
3. Per-product Filecheck panel with workflow, connector, and presentation overrides.
4. Order details metabox showing preflight results and secure production file downloads.

== Changelog ==

= 1.0.8 =
* Fixed: when a product option changed the workflow (for example Tri-Fold to Gate Fold), a customer's new file could be added to the job from the previous workflow, including one whose proof was already approved. A saved upload now resumes only under the workflow it was started with.
* New `window.filecheckWoo.setWorkflow('wf_...')` for scripts that change the workflow on the product page: it starts a separate job for guests and signed-in customers alike. `window.filecheckWoo.reset()` starts a new job under the same workflow.
* An upload in progress from before this update is not resumed after a page refresh; the customer uploads it again.

= 1.0.7 =
* New "When to Collect Artwork" setting, store-wide and per product: at checkout (as before), optional or after checkout, or after checkout only. Customers who pay without a file upload it later on your branded Filecheck upload page, where it is checked (and proofed, if your workflow has a proof step).
* Orders now send lines bought without a file to Filecheck once the order is paid or on hold, so they can be completed on the upload page. Unpaid checkouts are never sent.
* An "Upload your artwork" link appears in WooCommerce's customer order emails, on the order received page and in My Account while an order still needs artwork. It can be turned off in the plugin settings.
* Cart and checkout show "Artwork: Upload after checkout" for those products.
* Products left on "At checkout" work exactly as before.

= 1.0.6 =
* Fixed order file downloads: processing an order no longer fails with "API returned HTTP code 404". Each item's print-ready files (corrected where Filecheck fixed them, otherwise as uploaded) are saved to the order.

= 1.0.5 =
* Soft-proof previews now work in the block-based Cart: the cart item's product image is replaced with the uploaded files' proofs (WooCommerce 9.6+). Also applies to the Mini-Cart and the Checkout Block order summary.
* Fixed a text-domain mismatch flagged by Plugin Check (the catalog "Read more" link now uses the plugin's own text domain).

= 1.0.4 =
* Cart page now shows soft-proof thumbnails for uploaded files — first page per file with a page-count badge, capped with a "+N more" indicator (classic cart template).
* Proof lookups are cached per job, so the cart adds at most one API call per uploaded job.
* Files without proofing enabled are skipped; the cart looks unchanged for non-proofing workflows.
* Clearer API key placeholder text on the settings screen.

= 1.0.3 =
* WooCommerce is now declared as a required plugin (WordPress enforces the dependency on WP 6.5+).
* Added a Settings action link and a Docs link on the Plugins screen.
* Settings page: getting-started guidance with sign-up link and Dev Hub links for locating your API keys.
* More descriptive plugin description.

= 1.0.2 =
* First release on the WordPress.org plugin directory.
* New store listing with banners, icons, and screenshots.
* Expanded readme documentation and FAQ.

= 1.0.1 =
* Maintenance release.

= 1.0.0 =
* Initial public release.
* Filecheck Element CDN integration with client-side Add to Cart gating.
* Native form POST capture with WooCommerce AJAX session fallback for guest and custom checkouts.
* Product and global configuration screens.
* Secure server-side fulfillment streaming output files to a protected directory.
* High-Performance Order Storage (HPOS) compatible.

== Upgrade Notice ==

= 1.0.8 =
Fixes uploads being added to the previous workflow's job when a product option changes the workflow.

= 1.0.7 =
Adds artwork after checkout: customers can pay first and upload their files later from a link in their order email.

= 1.0.6 =
Fixes order file downloads, which failed with an HTTP 404 note on every order.

= 1.0.5 =
Proof previews now show in the block-based Cart, Mini-Cart, and Checkout order summary.

= 1.0.4 =
Adds soft-proof thumbnails for uploaded files on the cart page.

= 1.0.3 =
Declares the WooCommerce dependency and improves onboarding links on the Plugins and Settings screens.

= 1.0.2 =
First release available from the WordPress.org plugin directory.

= 1.0.1 =
Maintenance release.

= 1.0.0 =
Initial release.
