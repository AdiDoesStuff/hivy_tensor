# Hivy landing

The public beta page for Hivy, Amrita Coimbatore's campus feed, built by Tensor Club.
It has the landing section, release notes, contact, and links to the web app, the Android APK and the brochure.

Live at **https://sujay-197.github.io/hivy-landing/**

## Editing the page

It is plain HTML and CSS with no build step. Open `index.html` in a browser, or serve the folder:

```
python -m http.server 5180
```

- **Release notes:** add a new `<li class="tl">` at the top of the `timeline` list in `index.html`. Move the `tl--latest` class and the "Latest" tag to the new release.
- **Theme:** `css/tokens.css`, `css/fonts.css` and `fonts/` are copies from the app's design system (`packages/design-system`). Copy them again when the tokens change. `css/site.css` uses only those tokens.
- **Feedback link and contact email:** there is a `TODO` in the contact section of `index.html`.

Pushing to `main` publishes the page through GitHub Pages within a minute or two.

## Releasing an APK

Attach the APK to a GitHub release, tagged with the app version (the one on the sign-in screen):

```
gh release create v0.16.17 hivy-0.16.17.apk --title "Hivy 0.16.17" --notes "Beta rollout"
```

The newest APK is then always at
`https://github.com/Sujay-197/hivy-landing/releases/latest/download/<file name>`.
To use that link, give every release's APK the same file name, such as `hivy.apk`.
Then point the "Download the APK" card in `index.html` at it.
