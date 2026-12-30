# Invitation Collection · One Vercel project

Extract the archive. Keep all four invitation folders inside public.

## Deploy once

With Node.js installed, open a terminal in the extracted folder containing vercel.json. Run

    npx vercel --prod

Sign in when prompted. Select the existing gallery project to update it, or create a single new project for a first deployment. For Git deployment import the whole repository once, with the Other preset, no build command, and public as the output directory. No dependencies or environment variables are required.

## Navigation

- / opens the gallery.
- /pearl/ opens Pearl Heart.
- /gazette/ opens Myanmar Gazette with the full venue image.
- /jade/ opens Jade & Fern.
- /shinbyu/ opens Golden Shinbyu, a Burmese novice ordination invitation.

Clicking a cover opens a full page with an All templates link. The chain icon copies a clean URL without the preview control. The pages share deployment visibility. Anyone with access can visit the gallery and all four invitations. A direct URL is not a privacy control.

## Edit the samples

- public/index.html and gallery.css control the gallery. The previews render each live cover and automatically follow content edits. Keep collection.js in public.
- Pearl Heart uses a sample date in the past. Change the names and date in pearl/index.html and the date grid, heart, ICS start and exclusive next-day end in pearl/invitation.js. Update the names in pearl/reply.js.
- Golden Shinbyu uses public/shinbyu/ceremony.js for the hosts, sons, date, program and venue. Update the text in public/shinbyu/index.html for your family. Replace family.webp with a wide 3:2 photo or finished border artwork without lettering. The sample family portrait is AI-generated. The cover title is live Burmese text.
- For Gazette and Jade, edit wedding.js in each template folder for the names, date, schedule, location and map. Adjust invitation wording in each index.html. Replace the sample photos or illustrations as needed. Keep font licenses in place.
- The RSVP controls prepare messages for manual sharing or copying. There is no server-side guest list or automatic delivery.

## Local preview

Run python -m http.server 8080 --directory public from the project root. Open http://localhost:8080/ in your browser. Use a local server so the directory links work correctly.

## Interior artwork

All four invitations share public/interiors.css and public/interiors.js. Keep these at the public root alongside damask.svg. The script decorates only sections after the cover. Gallery thumbnails skip the effect. The number of floating details is set by the loop in interiors.js. CSS disables motion for visitors who prefer reduced motion. Replace the transparent square top-left ornaments using the same file names in pearl/roses.webp, gazette/offering.webp, jade/fern.webp or shinbyu/lotus.webp.
