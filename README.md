# Md. Golam Muktadir — Academic Website

A responsive, academic-style personal website designed for GitHub Pages. It uses plain HTML, CSS, and JavaScript — no coding framework, build step, or paid hosting required.

## 1. The easiest way to publish it

1. Sign in to GitHub.
2. Create a **new public repository** named exactly `YOUR-GITHUB-USERNAME.github.io` (replace with your GitHub username).
3. Download and unzip this project.
4. Upload **all files and folders inside** `muktadir-academic-website` to the repository's main page. Keep the folder structure.
5. Open **Settings → Pages**.
6. Under **Build and deployment**, choose **Deploy from a branch**.
7. Choose branch **main** and folder **/(root)**, then Save.
8. Wait a few minutes. Your website will appear at `https://YOUR-GITHUB-USERNAME.github.io`.

If you already have a GitHub Pages repository, upload these files there instead. The website's main page is `index.html`.

## 2. Update the website without coding

Almost all information lives in **`data.js`**. Open it on GitHub and click the pencil icon to edit. Change the text between quotation marks. Do not remove commas or quotation marks.

### Change your portrait
Upload a square or portrait photo to `assets/images/` and name it `profile.jpg`. The homepage will use it automatically. Or change `photo` near the top of `data.js`.

### Add or update a student
Find `"students"` in `data.js`. Each student has:
- `name`
- `batch`
- `photo`
- `position`
- `thesis`
- `interests`
- `paperUrl`
- `profileUrl`

Upload the student's photo into `assets/images/`, then set the `photo` path, for example: `"assets/images/student-01.jpg"`. Use a blank string for a link you do not have yet: `"paperUrl": ""`.

The project includes 20 starter profile spaces, with batch labels beginning in 2018. Replace the sample names and details with the real students' information. Add another `{ ... }` object to the array if you need more than 20.

### Add fieldwork stories and many photos/videos
Find `"fieldwork"` in `data.js`. Copy one project object and paste it after the last project, separated by a comma. Put the photos in `assets/images/` or `assets/media/`. Each project supports a cover photo, a description, and an array of media items. For video, use a direct video file URL or a public YouTube/Vimeo link in a link entry. Large video files are better hosted on YouTube/Vimeo and linked from the website rather than committed to GitHub.

### Add gallery photos
Find `"gallery"` in `data.js`. Copy an entry and change:
- `src`: image path, e.g. `assets/images/field-day-2026.jpg`
- `caption`: short caption
- `category`: `Fieldwork`, `Academic`, `Travel`, `Lab`, or `Personal` (you can add new categories)

The gallery automatically creates category filters and an image lightbox.

### Add publications and research topics
Copy an object inside `"publications"` or `"research"` and edit its fields. Use DOI/article URLs for the publication link.

### Add your CV
Upload your PDF to `assets/` and name it `Md_Golam_Muktadir_CV.pdf`. The CV button is already configured for that filename. Replace it whenever your CV changes.

## 3. Important editing tips

- Keep the quotation marks around text.
- Put a comma between objects in a list, but not after the final object.
- Do not delete the square brackets `[` `]` around lists or curly braces `{` `}` around objects.
- After editing on GitHub, click **Commit changes**. GitHub Pages will update automatically.
- You can preview the site locally by opening `index.html` in a browser, but the Google Fonts need an internet connection.
- Replace the sample student profiles before publishing. Get students' permission before posting their photographs, contact details, or other personal information.

## 4. Suggested file structure

```text
YOUR-GITHUB-USERNAME.github.io/
├── index.html
├── style.css
├── script.js
├── data.js          ← edit this file most of the time
├── README.md
└── assets/
    ├── Md_Golam_Muktadir_CV.pdf
    ├── images/
    │   ├── profile.jpg
    │   ├── student-01.jpg
    │   └── ...
    └── media/
```

## 5. Before you publish

1. Add your portrait.
2. Upload your latest CV PDF.
3. Replace the 20 sample student profiles with accurate, consented details.
4. Add actual fieldwork photographs and captions.
5. Review email, phone, and profile links in `data.js`.
6. Check the live website on both phone and desktop.
