# Hivy

**Your campus. One feed. Zero noise.**

Hivy is one verified place for events, hackathons, club recruitment, teammates and campus rooms at Amrita Vishwa Vidyapeetham, Coimbatore. It is built by Tensor Club and is in public beta.

This repository holds the beta landing page and the Android releases. The app's source code is kept elsewhere.

| | |
|---|---|
| Landing page | https://sujay-197.github.io/hivy_tensor/ |
| Web app | https://hivy.pages.dev |
| Android APK (latest) | [Download hivy.apk](https://github.com/Sujay-197/hivy_tensor/releases/latest/download/hivy.apk) |
| All releases | [Releases](https://github.com/Sujay-197/hivy_tensor/releases) |

Hivy is a student project, not an official Amrita service.

## Install on Android

1. On your phone, download [hivy.apk](https://github.com/Sujay-197/hivy_tensor/releases/latest/download/hivy.apk).
2. Open it. If Android asks, allow your browser to install apps.
3. Sign in with your @amrita.edu email and the 6-digit code it sends you.

To update, download and open the newest APK. It installs over the old one. iOS is coming soon. Until then, use the web app.

## What's in Hivy

- **Discovery:** Spotlight and Today, Events and Hackathons, Club Posts, Club Showcases
- **Campus tools:** Team Finder, Campus Map, Faculty Directory, Instant Search
- **Admin and safety:** Real-time alerts, Club Backoffice, an approval workflow, smart moderation

Every club event and post is reviewed by a Super Admin before students see it. Team contact details stay hidden until a join request is accepted.

## Releasing a new APK

Each release is tagged with the version shown on the app's sign-in screen. The APK is always uploaded as `hivy.apk`, so the "latest" download link never changes.

1. Copy the release APK and name it `hivy.apk`.
2. Create the release:

   ```
   gh release create v0.16.18 hivy.apk --title "Hivy 0.16.18" --notes "What changed, in a few lines"
   ```

   The newest release becomes "Latest", and the download link serves it automatically.
3. Add the version to the release notes on the landing page (see below). Also update the version in the "Download the APK" card in `index.html`.

Upload only production builds (package `app.tensor.hivy`), never staging builds.

## Editing the landing page

The page is plain HTML and CSS with no build step. Pushing to `main` publishes it through GitHub Pages within a minute or two.

To preview it locally:

```
python -m http.server 5180
```

Then open http://localhost:5180.

| What | Where |
|---|---|
| All page content | `index.html` |
| Release notes | the `timeline` list in `index.html`. Add the new release at the top, and move the `tl--latest` class and the "Latest" tag to it |
| Styles | `css/site.css`. It uses only design tokens, never raw colours or sizes |
| Design tokens and fonts | `css/tokens.css`, `css/fonts.css`, `fonts/`. These are copies from the app's design system; copy them again when it changes |
| Screenshots | `img/`, taken from the brochure |
| Brochure | `hivy-beta-brochure.pdf` |

Still to do: add the feedback form link and contact email in the contact section of `index.html` (marked `TODO`).

## Licence

The fonts are under the SIL Open Font License; see `fonts/OFL-*.txt`. The Hivy name, logo and screenshots belong to Tensor Club.
