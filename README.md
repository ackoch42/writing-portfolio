# How to update the writing portfolio

You can make these changes in a browser on any computer. Sign in to GitHub as `ackoch42`. If the files are on another computer, open GitHub there and upload them directly.

- [Open the live portfolio](https://ackoch42.github.io/writing-portfolio/)
- [Open the GitHub repository](https://github.com/ackoch42/writing-portfolio)

## 1. Find the right file and save your changes

| What you want to change | Where to go |
| --- | --- |
| Headlines, bio, publication links, or contact details | [Edit `index.html`](https://github.com/ackoch42/writing-portfolio/edit/main/index.html) |
| Fonts, colors, or spacing | [Edit `style.css`](https://github.com/ackoch42/writing-portfolio/edit/main/style.css) |
| The list of writing samples, poster, and slides | [Edit `samples/data.js`](https://github.com/ackoch42/writing-portfolio/edit/main/samples/data.js) |
| A new PDF | [Upload to `samples`](https://github.com/ackoch42/writing-portfolio/upload/main/samples) |
| A new image or MP4 | [Upload to `assets`](https://github.com/ackoch42/writing-portfolio/upload/main/assets) |

1. Open the file using the table. On the regular file page, the **pencil icon** also opens the editor.
2. Make your change. Click **Commit changes…**, type a short note such as `Update the About me paragraph`, and select **Commit directly to the main branch**. Click **Commit changes** again. This is GitHub’s save button.
3. Go to **Actions** and wait for the newest **pages build and deployment** run to show a green check. Then refresh the live site. [Check deployment](https://github.com/ackoch42/writing-portfolio/actions)

On an upload page, click **Choose your files**, select your files, and click **Commit changes**. GitHub’s browser upload limit is 25 MiB per file. The repository is public, so upload the versions you want readers to see. [GitHub upload help](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository)

## 2. Change text or a link

1. Open the homepage editor. [Edit the homepage](https://github.com/ackoch42/writing-portfolio/edit/main/index.html)
2. Use **Ctrl+F** on Windows or **Command+F** on Mac to find words already on the page. Try `Explore my work`, `About me`, or `Get in touch`.
3. Change the words between the angle-bracket tags. For example, `<h2>About me</h2>` can become `<h2>About Adam</h2>`. Keep the tags around the words. In the main headline, `<em>` makes words italic and `<br>` starts a new line.
4. To change a link destination, update the address inside the quotes after `href=`. To change what the visitor clicks, edit the words between `<a ...>` and `</a>`. For example, search for `Connect on LinkedIn` to find both parts of the contact link.
5. To change the name shown in the browser tab, find `<title>` near the top and change the words before `</title>`. Commit and check the live page.

## 3. Change fonts, colors, or spacing

1. Open the stylesheet editor. The settings just below `:root {` are a good place to start. [Edit the stylesheet](https://github.com/ackoch42/writing-portfolio/edit/main/style.css)
2. For headings, change the first font after `--serif:`. For paragraphs and navigation, change the first font after `--sans:`. Leave the other font names in place as backups for devices that lack your first choice. For example, `--serif: Cambria, Georgia, serif;` tries Cambria first.
3. For colors, replace the number and letters starting with `#`. Keep the setting name and the punctuation. For example, change `--accent: #275e51;` to `--accent: #245575;` for a blue accent.

| Setting | Where it shows up |
| --- | --- |
| `--paper` | Main page background |
| `--white` | Publication and sample cards, plus text on dark buttons |
| `--ink` | Main text, dark buttons, and the contact footer |
| `--muted` | Secondary text, including the intro and bio |
| `--accent` | Links and the italic part of the main headline |
| `--line` | Thin borders and dividers |

4. To change just the main headline size, look for `h1 { font-size:`. Its three `clamp(...)` values control the smallest size, how it grows with the screen, and its largest size. To change space around the About section, look for `padding-block` in the `.about` rule.
5. Commit and check the page on both a computer and a phone. Make sure text fits and is easy to read against its background.

## 4. Add a new writing example

1. Save the example as a PDF with a short filename such as `plain-language-summary.pdf`. Upload it from the computer that has it. [Upload a PDF](https://github.com/ackoch42/writing-portfolio/upload/main/samples)
2. Open the sample list. The poster and slides already have entries there. [Edit the sample list](https://github.com/ackoch42/writing-portfolio/edit/main/samples/data.js)
3. Paste the block below immediately after the first line, `window.portfolioSamples = [`. Keep the comma at the end of the block, which separates it from the next entry.

   ```json
   {
     "id": "00000000000000000000000000000003",
     "title": "Plain-language summary of your topic",
     "category": "Plain-language summary",
     "description": "One sentence about what this sample shows.",
     "source": "link",
     "url": "https://ackoch42.github.io/writing-portfolio/samples/plain-language-summary.pdf"
   },
   ```

4. Change the title, description, and filename at the end of the URL. The filename in the URL must match the upload exactly. Keep `"source": "link"`. For a sample hosted elsewhere, paste its public HTTPS address into `url` instead. You can also use `Evidence brief`, `Congress abstract`, `Patient education`, or `Other writing sample` as the category.
5. Commit and refresh the site after deployment. **Additional writing samples** appears below **Single Biomolecules** once you add the first example. For each later sample, use a different ID with the same 32-character format. For example, change the last two digits to `04`, then `05`.

To change the title or description of an existing sample, edit its entry in the same file. To remove a listing from the page, delete that entry and leave one comma between the remaining entries, with no comma just before `];`. The uploaded PDF itself is managed separately in the `samples` folder.

## 5. Replace the poster or slides

1. Export the new version as a PDF and upload it. [Upload the replacement PDF](https://github.com/ackoch42/writing-portfolio/upload/main/samples)
2. In `samples/data.js`, find `single-biomolecules-poster` or `single-biomolecules-slides`. If you used a new filename, change the filename at the end of that entry’s `url`. Keep the `slot` line so it stays under **Single Biomolecules**. [Edit the sample list](https://github.com/ackoch42/writing-portfolio/edit/main/samples/data.js)
3. After publishing, open the PDF from the live page to check that it’s the right version. [Open Single Biomolecules](https://ackoch42.github.io/writing-portfolio/#presentations)

## 6. Change the homepage video or switch to a picture

1. Upload the new MP4 or image. [Upload to `assets`](https://github.com/ackoch42/writing-portfolio/upload/main/assets)
2. Open the homepage editor and search for `hero-photo`. The line starting with `<video` points to `assets/microscope.mp4`. For a new video, change only the filename inside `src="..."`. Leave `controls` in place so readers can play and pause it. [Edit the homepage](https://github.com/ackoch42/writing-portfolio/edit/main/index.html)
3. To use a still image, replace the `<video ...></video>` lines with the line below. Keep the surrounding `<figure>` lines. Change the filename and the description between the `alt` quotes to match the new image.

   ```html
   <img src="assets/microscope.jpg" alt="A microscope on a desk">
   ```

4. Commit and check that the photo loads or the movie plays on the live homepage.

## 7. Check or undo an edit

- **The live site looks the same.** Wait for the newest Pages run to show a green check, then refresh the public site. [Check deployment](https://github.com/ackoch42/writing-portfolio/actions)
- **A PDF or video link is broken.** Check that the file is in `samples` or `assets` and that its spelling, capitalization, and extension match the link.
- **You want an older version.** Open the file on GitHub and choose **History**. Find the last version that looked right, copy the text you want to restore, paste it into the current file editor, and commit a new change.
