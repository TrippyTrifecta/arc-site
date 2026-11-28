# Closing December 5: Your Next 4 Days

A step-by-step guide, one page at a time, for residents of a rehab facility that closes December 5.

- One file: `index.html`. Plain HTML, CSS, and a little JavaScript.
- No frameworks, no build step, no images, no web fonts.
- No forms, analytics, cookies, or tracking. Nothing is sent anywhere.
- Checkmarks are saved only in the visitor's browser (`localStorage`).

## Preview locally

Open `index.html` in a browser. That is all.

To test on a phone, run a local server in this folder and open the address on the phone (same Wi-Fi):

```
python3 -m http.server 8000
```

Then visit `http://<your-computer-ip>:8000/`.

Things to check:

- The guide is one file with many "pages". Each step and each call has its own page (addresses look like `index.html#/211`). Back and Next buttons walk people through in order.
- Every call page has a script, questions to ask, and boxes to write down the answer.
- Tap a number. The phone should start a call.
- Tick a box or type in a field, reload, and it stays.
- No sideways scrolling at 320px wide (only the Step 5 table scrolls).

To add or change a number or script, edit the `C` list near the top of the `<script>` in `index.html`.

## Publish with GitHub Pages

1. Create a new public GitHub repository.
2. Put `index.html` and `README.md` at the top level of the repository.
3. On GitHub, open **Settings > Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
5. Choose branch `main` and folder `/ (root)`. Click **Save**.
6. Wait a minute or two. The site will be at `https://YOUR-NAME.github.io/YOUR-REPO/`.

Tip: repository and account names show in the URL. Pick names you are comfortable making public.

## Notes

- Phone numbers can go out of date. Call each one before sharing the page.
- The footer says: "Not legal advice. For legal help, call Legal Aid of the Bluegrass 859-431-7313 or Appalachian Research and Defense Fund 606-679-7313."
