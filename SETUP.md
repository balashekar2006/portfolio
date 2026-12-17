# Setup guide

## 1. Create the Firebase project (free)
1. Go to https://console.firebase.google.com > **Add project** (skip Analytics).
2. **Build > Firestore Database > Create database** > Production mode > pick the nearest region (e.g. Mumbai).
3. **Build > Authentication > Get started > Email/Password > Enable**.
4. In Authentication > **Users > Add user**: email `balashekar202@gmail.com` + a strong password. This is your only admin login.
5. **Project settings (gear) > Your apps > Web (`</>`)** > register app > copy the `firebaseConfig` values.

## 2. Paste keys
Open `firebase-config.js` and replace the four `PASTE_...` values.

## 3. Lock it down (important)
Firestore > **Rules** tab > paste the contents of `firestore.rules` > **Publish**.
This makes the site public-read, visitor tracking write-only, and everything else readable/writable only by you.
(If you use a different admin email, change it in both `firestore.rules` and `admin.html`.)

## 4. Deploy
Firebase Hosting is easiest:
```
npm i -g firebase-tools
firebase login
firebase init hosting     # public dir: . (this folder), single-page app: No
firebase deploy
```
Netlify / Vercel / GitHub Pages also work: just upload this folder.
Then in Firebase > Authentication > Settings > **Authorized domains**, add your live domain.

## 5. Use it
- Site: `yourdomain/`  ·  Admin: `yourdomain/admin.html` (not linked anywhere, marked noindex).
- First admin login auto-saves your current content to the database. Edit any section and hit Save; the live site updates instantly.
- **Maintenance**: admin > Maintenance > Turn ON. Visitors see the maintenance page within a second, no reload.
- Dashboard counters and the visitor/click/lead lists refresh every 5 seconds.

## Skill & project detail pages (new)
- `skill.html` and `project.html` are single template pages. One page serves every skill or project — the content shown depends on the `?id=` in the URL, which is generated from the skill/project name.
- In admin, open **Skills** or **Projects**. Each item now has a **Page URL** field (leave blank and it fills itself from the name) and a **story** box for the longer write-up.
- Below that, use **+ Add photo/video** to attach media: choose Image, Video file, YouTube, Instagram, or External link, then paste the URL.
  - Image / Video file: a direct link to the file (e.g. one you've uploaded to Google Drive, Imgur, or your own hosting, set to public).
  - YouTube: paste the normal video URL.
  - Instagram: paste the post or reel URL (e.g. `https://www.instagram.com/reel/XXXX/`).
  - External link: any URL — shown as a plain "View" button.
- A "View Skill Journey" / "View Project Details" link appears on the card automatically once that item has a story or at least one photo/video. Items with neither show the card as before, with no extra link.
- Remember to also copy `skill.html` and `project.html` into your `web` folder alongside `index.html`, and redeploy with `firebase deploy` for them to go live.

## Notes
- Photo: keep `profile.jpg` in the folder, or paste any image URL in Profile.
- Resume: upload a PDF next to index.html and enter its filename (e.g. `resume.pdf`) in Contact.
- Country/city come from a free IP lookup (ipapi.co); ad-blockers may hide it (shows "Unknown"). Consider adding a short privacy note to your site.
- Free limits (Spark plan) are far above what a portfolio needs.
