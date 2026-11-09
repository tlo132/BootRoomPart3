# Boot Room

A five-page website for Boot Room, a fictional football gear retailer in Pretoria. This is the WEDE5020 portfolio of evidence. Part 1 was the HTML structure, Part 2 added the CSS styling and responsive layout, and Part 3 adds JavaScript, working forms, SEO and deployment.

Pages: index.html, products.html, about.html, contact.html and enquiry.html. All pages link to css/style.css and load the scripts they need from the js folder.

Live site: https://your-username.github.io/bootroom/

## Part 3 overview

### JavaScript

All JavaScript is in the js folder and loaded with the defer attribute so it never blocks the page from showing. There is no inline JavaScript in the HTML. Each page only loads the files it needs: main.js everywhere, data.js and products.js on the products page, forms.js on the enquiry and contact pages, gallery.js on the about page and map.js on the contact page.

The products page now loads its list from data/products.json using fetch (MDN Web Docs 2024i). The table rows are built with the DOM and a visitor can search by name or category, filter by category and sort by name or price. The original table is still in the HTML so the page works without JavaScript, and the script replaces it once the data arrives. If fetch fails, for example when the file is opened straight from disk, data.js falls back to a copy of the list so the page still works.

The enquiry page has an accordion of common questions, and the products page has tabs for sizing, delivery and returns. Both follow the W3C patterns for roles and keyboard use (W3C n.d.a; W3C n.d.b). The tabs can be moved with the left and right arrow keys.

The about page has a gallery with a lightbox built on the dialog element (MDN Web Docs 2024d). Clicking a picture opens it bigger, and the next, previous and close buttons, the arrow keys, Esc and a click on the dark background all work. Without JavaScript the thumbnails are plain links to the full image.

The contact page has an interactive map made with Leaflet and OpenStreetMap tiles (Leaflet n.d.; OpenStreetMap n.d.). The Leaflet files load from unpkg with integrity hashes so the browser rejects them if they were changed. The address is made up for this project, so the marker sits in central Pretoria.

For animation, the hero text slides in on load, cards lift when hovered, the gallery images zoom slightly, nav links get an underline and buttons shrink a little when pressed. Anything below the fold fades in as it scrolls into view using IntersectionObserver (MDN Web Docs 2024f). All of this is switched off for visitors whose device is set to reduce motion.

### Forms

Both forms use HTML5 validation attributes (required, type, minlength, maxlength, pattern, min and max) and forms.js turns whatever the browser finds wrong into a message under the field (MDN Web Docs 2024a). Fields are checked when the visitor leaves them and again on submit, and focus jumps to the first bad field. The error text is tied to its field with aria-describedby and aria-invalid so screen readers read it out. Names can only have letters, spaces, apostrophes and hyphens. Phone numbers are optional but must be a South African number if filled in. The date on the enquiry form cannot be in the past.

The enquiry form asks for a product, a quantity and an optional date needed by. When it passes validation the script fetches the product data again and shows a quote on the page without reloading: price each, subtotal, a 10% discount when the quantity is over ten, the total, and an availability message. If the quantity is more than the stock, the quote says how many are in stock and gives a later ready date for the rest. If the date the visitor needs it by is earlier than the ready date, the quote says so. The stock numbers in products.json are made up for the project.

The contact form asks for a name, email, optional phone number, message type and a message of 10 to 1000 characters, with a live character count. Once it validates, the script compiles everything into an email addressed to BootRoom@Sports.co.za (set in the SHOP_EMAIL constant at the top of forms.js), shows a preview, and gives the visitor a button that opens the email in their own email app. Nothing is sent until they press send there. The form's action attribute is a mailto address, so it still does something if JavaScript is off.

There is no server behind this site, so there is no real AJAX POST for the contact form. forms.js has a FORM_ENDPOINT constant. If a form service URL is put there, the form sends the data with fetch instead and only falls back to the email if that fails.

### SEO

For on-page SEO, each page has its own title and meta description, written around what the page is about and where the shop is. I picked the keywords by thinking about what a parent or club manager in Pretoria would type into Google, and gave each page its own main phrase: football boots Pretoria on the home page, football boots prices on products, football shop Pretoria on about and contact, and football kit quote on the enquiry page. These are also in the meta keywords tag, although Google says it does not use that tag (Google Search Central n.d.d). Every page has one h1 with h2 and h3 headings below it in order. Images have descriptive file names such as football-boots.jpg and team-football-kit.webp, descriptive alt text, and width and height attributes. Pages link to each other from inside the text, not just the menu. The site is mobile friendly through the viewport tag and the responsive CSS from Part 2. File names are short and descriptive, so the URLs are clean.

Each page also has a canonical link, Open Graph tags so links look right when shared (Open Graph protocol n.d.), and the home and contact pages have LocalBusiness structured data with the address, phone number and opening hours (Google Search Central n.d.c).

For off-page SEO I have not been able to do much because the shop is a made-up project, so this is my plan. I would set up a Google Business Profile for the Pretoria address, which is the main thing for local search. I would ask local schools, clubs and leagues to link to the site from their kit and equipment pages, since links from relevant local sites count for more than random ones. I would also make Facebook and Instagram pages for the shop, post photos of teams in their kit, and put the site link in the profile. I have not added social media links to the site because the accounts do not exist and dead links would hurt more than help.

robots.txt tells search engines they can crawl the site but not the data folder, and points to the sitemap (Google Search Central n.d.b). sitemap.xml lists all five pages (Google Search Central n.d.a). Both files use the live site address, so they need that address to be correct.

### Page speed and security

For speed, there is one small stylesheet, scripts are deferred, images below the fold use lazy loading, and every image has its size set so the layout does not jump. The images are all under 55 KB. The Leaflet map files only load on the contact page.

For security, every page has a Content-Security-Policy meta tag that only lets scripts, styles, images and requests come from the site itself, plus unpkg and OpenStreetMap on the contact page only (MDN Web Docs 2024b). The script never uses innerHTML. Everything a visitor types is put on the page with textContent, so it cannot add HTML or scripts. The Leaflet files have integrity hashes, there is a referrer policy, and form input is checked for length and format. HTTPS comes from the hosting platform. GitHub Pages does not let me set response headers, which is why the policy is in a meta tag.

### Deployment

The site is deployed with GitHub Pages from the main branch of the repository. After deploying, the address https://your-username.github.io/bootroom/ in the canonical tags, Open Graph tags, JSON-LD, robots.txt and sitemap.xml was replaced with the real address.

### Testing

I tested the site in Chromium at 1440px, 768px and 375px wide. I checked the search, filter and sort, the tabs and accordion with mouse and keyboard, the lightbox, the map, every validation message on both forms, the quote for under ten items, over ten items and more than the stock, and the email preview. All requests return without errors and nothing scrolls sideways at the three widths.

## Screenshots

Desktop (1440px): add screenshot here

Tablet (768px, iPad): add screenshot here

Mobile (375px, iPhone SE): add screenshot here

Taken with Chrome DevTools device mode.

## Part 2 overview

I built one external stylesheet and linked it on every page. It starts with a reset, then sets the base font, colours and spacing on the body and :root. Colours are stored as custom properties (grass green, chalk white, signal yellow) so the palette can be changed in one place. Headings use Georgia and body text uses Verdana.

The desktop layout uses CSS Grid for the hero, the product cards and the two column pages, and Flexbox for the header and navigation. Links, buttons and form fields have :hover, :focus and :active styles so they react when used.

For responsive design I used two breakpoints. At 900px (tablet) the cards drop to two columns and the hero and two column pages stack into one. At 600px (mobile) the navigation stacks, the cards become one column, the products table turns into stacked rows, and buttons go full width. Font sizes and spacing use rem and em, and widths use percentages or fr units. Images use the picture element with srcset and sizes so smaller screens can load a smaller version.

The images in the images folder are placeholders, listed in the references below.

## Changelog

### Part 1 feedback changes

Add one entry for each point of feedback from Part 1. Say what the feedback was, which file you changed and what you did.

### Part 2 feedback changes

Add the exact feedback comments from Part 2 here, with what you changed for each one. While going back over the Part 2 files I also found and fixed the following.

about.html: the h2 for "Our aim" was missing its opening bracket, so it showed on the page as the text "h2>Our aim</h2>". I fixed the tag.

css/style.css: this README said headings used Georgia, body text used Verdana, colours were custom properties and links had hover and focus styles, but the stylesheet used Arial and had none of the others. I added the custom properties, switched the fonts to Georgia and Verdana, and added :hover, :focus-visible and :active styles to links, buttons and fields. I also added a style for the current page link in the menu, since the class was in the HTML but had no CSS.

contact.html: the Part 1 brief asks for a form on both the enquiry and contact pages, but contact.html had none. It now has a message form (details under Part 3 changes).

All pages: the srcset values said 800w but the images are only between 375px and 669px wide, so I changed them to the real widths and added width and height attributes. I also put a space after "Email:" on the contact page, which was missing.

### Part 3 changes

Added js/main.js: footer year, scroll fade-in, accordion and tabs.

Added data/products.json and js/data.js: the product list is now loaded with fetch, with a backup copy for when the file is opened without a server.

Added js/products.js and a controls form on products.html: search box, category filter and sort menu, a result count and a no results message. The static table rows kept their place in the HTML and got data-label attributes so the mobile layout shows a label beside each value.

Added tabs for sizing, delivery and returns to products.html.

Added js/gallery.js and a gallery with a dialog lightbox to about.html.

Added js/map.js and the Leaflet map to contact.html, with integrity hashes on the Leaflet files.

Added js/forms.js. Rebuilt the form on enquiry.html with a product list filled from the JSON, a quantity, an optional date needed by, an optional message and live validation with error messages. Submitting it shows a price and availability quote on the page. Added an FAQ accordion under the form.

Added a validated message form to contact.html that compiles an email to BootRoom@Sports.co.za and shows a preview with a button to open it. Added a live character counter.

Added robots.txt and sitemap.xml in the project root.

Added SEO to every page: unique title and meta description, meta keywords, canonical link, Open Graph and Twitter tags, a favicon, and LocalBusiness JSON-LD on the home and contact pages. Reworded the home, products and about text to include the keywords and added links between pages inside the text. Changed the home heading to "Football gear for the whole squad" and the products heading to "Football boots, kits and balls".

Renamed the images to descriptive names: boots.jpg to football-boots.jpg, kit.webp to team-football-kit.webp, balls.jpg to match-footballs.jpg, stadium.jpg to football-pitch-from-above.jpg and logo.png to boot-room-logo.png. Updated every page. Replaced the "placeholder" alt text with proper descriptions and added loading="lazy" to the images below the fold.

Added a Content-Security-Policy tag and a referrer policy to every page, plus a skip to content link, aria-current on the active menu link and aria-labels on the navigation.

Added CSS for the animations, the products controls, tabs, accordion, gallery, lightbox, form errors, quote box, email preview and map, including reduced motion and mobile rules.

## References

Boot Room logo image. 2026. Created in Microsoft Designer for use in the website prototype. [online]. Available at: images/boot-room-logo.png (Accessed 5 October 2026).

Google Search Central. n.d.a. Build and submit a sitemap. [online]. Available at: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap (Accessed 8 November 2026).

Google Search Central. n.d.b. Introduction to robots.txt. [online]. Available at: https://developers.google.com/search/docs/crawling-indexing/robots/intro (Accessed 8 November 2026).

Google Search Central. n.d.c. Local business structured data. [online]. Available at: https://developers.google.com/search/docs/appearance/structured-data/local-business (Accessed 8 November 2026).

Google Search Central. n.d.d. Meta tags that Google supports. [online]. Available at: https://developers.google.com/search/docs/crawling-indexing/special-tags (Accessed 8 November 2026).

Leaflet. n.d. Leaflet Quick Start Guide. [online]. Available at: https://leafletjs.com/examples/quick-start/ (Accessed 8 November 2026).

MDN Web Docs. 2024a. Client-side form validation. [online]. Available at: https://developer.mozilla.org/en-US/docs/Learn/Forms/Form_validation (Accessed 8 November 2026).

MDN Web Docs. 2024b. Content Security Policy (CSP). [online]. Available at: https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP (Accessed 8 November 2026).

MDN Web Docs. 2024c. CSS Grid. [online]. Available at: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Basic_concepts_of_grid_layout (Accessed 5 October 2026).

MDN Web Docs. 2024d. <dialog> element. [online]. Available at: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog (Accessed 8 November 2026).

MDN Web Docs. 2024e. Flexbox. [online]. Available at: https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Flexbox (Accessed 5 October 2026).

MDN Web Docs. 2024f. Intersection Observer API. [online]. Available at: https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API (Accessed 8 November 2026).

MDN Web Docs. 2024g. Media queries. [online]. Available at: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_media_queries/Using_media_queries (Accessed 5 October 2026).

MDN Web Docs. 2024h. <picture> element. [online]. Available at: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/picture (Accessed 5 October 2026).

MDN Web Docs. 2024i. Using the Fetch API. [online]. Available at: https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch (Accessed 8 November 2026).

Open Graph protocol. n.d. The Open Graph protocol. [online]. Available at: https://ogp.me/ (Accessed 8 November 2026).

OpenStreetMap. n.d. Copyright and License. [online]. Available at: https://www.openstreetmap.org/copyright (Accessed 8 November 2026).

W3C. n.d.a. Accordion Pattern. [online]. Available at: https://www.w3.org/WAI/ARIA/apg/patterns/accordion/ (Accessed 8 November 2026).

W3C. n.d.b. Tabs Pattern. [online]. Available at: https://www.w3.org/WAI/ARIA/apg/patterns/tabs/ (Accessed 8 November 2026).

W3Schools. n.d.a. CSS Grid. [online]. Available at: https://www.w3schools.com/css/css_grid.asp (Accessed 5 October 2026).

W3Schools. n.d.b. CSS Media Queries. [online]. Available at: https://www.w3schools.com/css/css_rwd_mediaqueries.asp (Accessed 5 October 2026).
