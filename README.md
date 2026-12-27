# BoardQuestionPaper Website

A responsive static website for listing previous-year question papers and study resources. It works on GitHub Pages and does not need a server or database.

## Files
- `index.html` — website structure
- `style.css` — responsive styling
- `script.js` — filters, search, language switcher and paper catalogue

## Add real question papers
Open `script.js` and find:

```js
const papers = [];
```

Add entries in this format:

```js
const papers = [
  {
    board: "Maharashtra SSC",
    class: "10",
    subject: "Science 1",
    year: "2025",
    language: "Semi-English",
    url: "https://YOUR-PUBLIC-PDF-LINK.pdf"
  }
];
```

Use only PDF links you are allowed to share. The site currently contains no question paper PDFs; the catalogue is intentionally empty so it does not show fake download links.

Supported board names:
- `Maharashtra SSC`
- `Maharashtra HSC`
- `CBSE`
- `Other State Board`

## Publish on GitHub Pages
1. Open your `BoardQuestionPaper` repository on GitHub.
2. Choose **Add file → Upload files**.
3. Upload `index.html`, `style.css`, `script.js`, and `README.md` from this folder.
4. Commit the changes to the `main` branch.
5. Open **Settings → Pages**.
6. Under Build and deployment, choose **Deploy from a branch**.
7. Select branch `main` and folder `/ (root)`, then save.
8. Wait for GitHub Pages to publish. Your site address will appear in the Pages section.

If the site does not update immediately, wait a few minutes and refresh.
