# GMSSS Khundian — School Website Starter Project

A responsive, five-page informational school website built with HTML5, CSS3 and vanilla JavaScript.

## Pages
- `index.html` — Home
- `about.html` — About Us
- `faculty.html` — Faculty and staff (placeholder profiles)
- `activities.html` — Activities and gallery (sample SVG illustrations)
- `academics.html` — Academic resources and contact details

## Run locally
1. Extract the ZIP file.
2. Open the folder in Visual Studio Code.
3. Install the **Live Server** extension.
4. Right-click `index.html` and select **Open with Live Server**.
5. Click through all navigation links and test at mobile and desktop widths.

You can also open `index.html` directly in a browser. Live Server is recommended during editing.

## Customise before publishing
Search the project for phrases such as:
- `Replace with approved name`
- `Add approved staff details`
- `Add official school number`
- `Add official school email`
- `Add verified PIN code`
- `Upload the approved PDF`

Replace placeholders only with accurate information approved by the school administration.

### Replace the sample gallery
The files in `images/` are original SVG illustrations used as temporary placeholders. Replace them with school photographs that have been approved for public display. Keep the same filenames or update the image paths in `activities.html`.

### Add PDF documents
Place approved PDF files in the `documents/` folder, then replace the `href="#"` values in `academics.html`, for example:
`href="documents/academic-calendar.pdf"`

## Deploy
This is a static website and does not require Python, a database or a server-side runtime.

### GitHub Pages
1. Create a GitHub repository and upload the contents of this folder.
2. In repository **Settings → Pages**, choose the deployment source/branch as instructed by GitHub.
3. Wait for the published URL to appear in the Pages settings.
4. Configure a custom domain only after the school has approved the domain ownership and official website arrangements.
5. Enable HTTPS when available.

Cloudflare Pages is another option for static-site hosting. Follow its current official documentation.

## Before public launch — checklist
- [ ] Obtain written/appropriate approval from the school administration and relevant department.
- [ ] Confirm who owns and administers the domain and hosting account.
- [ ] Verify the school name, designation, address, contact details and all claims.
- [ ] Replace all sample text and placeholder profiles.
- [ ] Obtain appropriate consent and approval before publishing identifiable student photographs.
- [ ] Do not publish student personal data, marks, phone numbers, addresses or sensitive records.
- [ ] Remove any links that are still placeholders.
- [ ] Test every page and link on a phone and computer.
- [ ] Keep a local backup and a copy of the source code.

## Future development
For online admission, student records or fee payment, plan a separate backend application with authentication, role-based access, secure data handling, backups, security testing and departmental approval. A Python Django + PostgreSQL architecture could be considered at that stage. Do not collect sensitive student information through this static website.
