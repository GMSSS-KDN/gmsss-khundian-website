# GMSSS Khundian — school website (Version 8)

A responsive static website using HTML5, CSS3 and vanilla JavaScript. No additional hosting or backend is required.

## Pages
- `index.html` — Home: welcome slideshow, leadership, school introduction, two-row campus gallery, Principal's message.
- `about.html` — School profile and CBSE affiliation details.
- `faculty.html` — Principal and staff categories, with the official teaching staff PDF.
- `activities.html` — School activities and three photographic galleries.
- `academics.html` — Academic calendar, additional resource categories, contact information.
- `mandatory-disclosure.html` — General information and disclosure document tables.

## Version 6 changes
The supplied new logo is used on all six pages; its circular emblem is displayed beside the live, readable school name, avoiding the repeated wordmark in the original wide image. The underline extends across the identity text. The five campus photographs are displayed as a three-plus-two grid on desktop; on narrow screens the grid reflows. The photos are not stretched or cropped in the campus grid. The home welcome slideshow remains unchanged.

The About page adds CBSE Affiliation No. 620379 and School Code 44490, as confirmed by the supplied letter, which states that the affiliation period is 1 April 2026 to 31 March 2031. Faculty now shows Shri Hemraj Verma, Principal, with his supplied photograph; teaching staff details are accessible via PDF. Requested editorial notes were removed from the public pages. The academic calendar and five disclosure PDFs are linked in new browser tabs. Remaining resource and disclosure items are marked unavailable rather than using dead links.

## Preview and deploy
1. Extract the ZIP into a new folder; keep Version 7 as a backup.
2. Open `index.html` in Chrome or start a local server from the extracted folder (for example, `python -m http.server 8000`).
3. Review all six pages on desktop and mobile, and open every PDF. Confirm with school administration that the public documents and staff details are approved for publication.
4. Upload the **contents** of this folder to the existing `redesign-homepage` branch in GitHub, preserving the `css`, `js`, `images`, and `documents` folders. Commit the changes.
5. Review the Cloudflare Pages preview and merge to the production branch only after approval. The existing domain and DNS settings do not need to change.

## Before publication
- Obtain approval for the logo, official details, staff information and all public documents.
- Confirm which links, placeholders and records are still missing. The mandatory disclosure table is not a certification of compliance. Publish all applicable approved disclosures in the prescribed format.
- Review all images, records and personal information before public release; never publish confidential student data or private information without appropriate authorization.
- Confirm school approval and appropriate consent for the supplied activity photographs before public display.
- Keep source and previous ZIP backups.

## Updating files
To replace a PDF, overwrite the corresponding file in `documents/mandatory-disclosure/`, preserving the exact filename, or update every associated link to the new filename. See that folder's README for mappings. To add an additional disclosure, replace its pending status with a working PDF link using the same markup as the existing rows.


## Version 7 changes
Contact labels are replaced by accessible location, phone and email symbols on all pages. The school identity uses the authentic campus-garden photograph with a navy contrast overlay; the comma after School is removed from the masthead. The homepage principal heading and profile designation include the requested honorific, while the original signed message text is unchanged. The Activities page includes Digital Awareness and Values & Citizenship plus original photos from all three supplied groups (3 classroom, 5 sports and co-curricular, 4 science). On wider screens each group is a separate vertical column, and on smaller screens they reflow. The SMC PDF is linked from the corresponding disclosure row without modification.

Before public release, confirm permission to publish identifiable student photographs and the SMC document, which includes student representatives' names. Review the final desktop and mobile layout and all six disclosure PDFs.

## Version 8 changes
The masthead uses the supplied high-resolution `Background3.webp` mountain landscape, saved unchanged as `images/masthead-mountains.webp`. The homepage welcome slideshow and all three Activities galleries rotate automatically every six seconds. Previous, Next, slide numbers, Play and Pause controls have been removed. Each slideshow pauses when hovered or keyboard-focused and follows reduced-motion preferences (activity photos appear as a static list for those visitors). All original campus and activity images and PDF documents are retained. The first classroom photo is titled Digital Library. The five photo Our Campus grid on the homepage remains unchanged.
