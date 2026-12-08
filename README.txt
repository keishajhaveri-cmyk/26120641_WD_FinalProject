CRAVECRAFT WEBSITE - README
===========================

Website for CraveCraft, a home bakery in Mumbai
(hampers, desserts & gifts, 100% eggless).
Built with plain HTML, CSS and JavaScript. No frameworks.


FOLDER STRUCTURE
----------------
cravecraft/
    index.html          Home page
    about.html          Our story, why people love us, pop-ups
    menu.html           Full menu with prices, filter buttons, price table
    hampers.html        Occasion hampers, bulk orders, how it works
    gallery.html        Photo slider + photo grid
    contact.html        Contact details + order request form
    style.css           All the styles (one stylesheet)
    script.js           All the JavaScript (one file, used by every page)
    README.txt          This file
    images/
        logo.webp
        eggless-mark.svg
        birthday-hamper.webp    brownie-range.webp     brownie-spread.webp
        brownies-box-4.webp     brownies-box-6.webp    bulk-order.webp
        chocolate-cake.webp     congrats-hamper.webp   cookies-box-4.webp
        cupcakes.webp           diwali-hampers.webp
        festive-range.webp      floral-cake.webp       jungle-cake.webp
        nutella-brownies.webp   rakhi-hamper.webp      stall-table.webp
        stuffed-cookies.webp
        biscoff-cheesecake.webp brownie-flavours.webp  cake-bowl.webp
        cake-chocolate.webp     cake-cricket.webp      cake-floral.webp
        cake-lavender.webp      cookie-flavours.webp   cookie-tin.webp
        custom-cakes.webp       mousses.webp


THINGS STILL TO REPLACE
-----------------------
Search all files for [TO REPLACE] and fill in:
    - about.html    : Shweni's own lines about why she started baking
    - about.html    : next pop-up event name, college and date
    - contact.html  : how many days in advance people should order
    - contact.html  : Google Form ID and entry IDs (see below)
    - every page    : "Website by [TO REPLACE: your name]" in the footer


SETTING UP THE ORDER FORM (Google Forms)
----------------------------------------
1. Go to forms.google.com and make a new blank form called
   "CraveCraft Order Request" (use the owner's Google account if possible).
2. Add these questions in this order:
       Your name                 - Short answer
       Email                     - Short answer
       Phone / WhatsApp number   - Short answer
       What are you craving?     - Checkboxes: Cookies, Brownies, Cakes,
                                   Cupcakes, Desserts, Hamper, Bulk order
       What's the occasion?      - Multiple choice: Birthday, Festival,
                                   Corporate, Just because
       How many boxes/hampers?   - Short answer
       When do you need it?      - Short answer
       Anything else?            - Short answer
   The checkbox and multiple choice options must be spelled EXACTLY
   the same as in contact.html.
3. Click the three dots (top right) > "Get pre-filled link".
   Type anything in every answer, tick one box, then "Get link" > "Copy link".
4. Paste the link into Notepad. It looks like:
   https://docs.google.com/forms/d/e/1FAIpQL...xyz/viewform?entry.123456=a&entry.789012=b...
       - The long code between /e/ and /viewform is your FORM ID.
       - Each entry.NUMBER is one question's ID, in the same order as step 2.
5. In contact.html:
       - put the FORM ID into the form's action:
         https://docs.google.com/forms/d/e/FORM-ID-HERE/formResponse
       - replace each entry.[TO REPLACE: ...] with the matching entry.NUMBER
         (all 7 checkboxes use the SAME number, all 4 radios use the SAME number).
6. Test it: fill in the form on your site and press Send. You should see
   Google's "Your response has been recorded" page, and the answer appears
   in the Responses tab of the Google Form.
7. In the Responses tab, click the three dots > "Get email notifications
   for new responses" so the owner gets an email for every order.

Backup: if the form isn't set up yet, the WhatsApp, Call and email links
on every page already work.


ADDING CUSTOMER REVIEWS LATER
-----------------------------
Reviews were left out because we don't have real ones yet.
To add them, copy the "Why people keep coming back" section in about.html,
change the heading to "What our customers say", and put each review in a
card with the customer's first name (ask their permission first).
