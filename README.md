# Haynes Homegrown Website

A simple, attractive, mobile-friendly plant catalog for a home-based plant business. It is a static website, so it can be previewed locally in VS Code and hosted free with GitHub Pages.

## Preview on a MacBook using VS Code

### Recommended method: Live Server

1. Download and unzip the website folder.
2. Open **Visual Studio Code**.
3. Select **File → Open Folder**.
4. Choose the `haynes-homegrown-site` folder.
5. In VS Code, open the **Extensions** panel.
6. Search for **Live Server** by Ritwick Dey and install it.
7. Open `index.html`.
8. Click **Go Live** in the bottom-right corner of VS Code.

The website should open in your browser at an address similar to:

`http://127.0.0.1:5500/`

### No-extension method

Open the VS Code terminal and run:

```bash
python3 -m http.server 8000
```

Then visit:

`http://localhost:8000`

Stop the server by returning to the terminal and pressing **Control + C**.

## Current sample plant catalog

The site currently displays eight sample plants:

- Roma Tomato
- Cherry Tomato
- Bell Pepper
- Jalapeño Pepper
- Sweet Basil
- Mint
- Cucumber
- Marigold

Clicking a plant image or **Know more** opens a detail window with a short description and three quick points.

## Change the plant names, details, and prices

Open `script.js`. The plant information is stored near the top in the `plants` list. Edit:

- `name`
- `image`
- `summary`
- `points`
- `price`

Replace the sample SVG files in the `assets` folder with your real plant photos later. Keep the same filenames, or update the matching `image` path in `script.js`.

## Update contact information

Open `index.html` and replace:

- `(000) 000-0000`
- `hello@example.com`
- `@HaynesHomegrown`
- `Your City, State`
- The sample pickup hours
- The business name, if needed

## Deploy through GitHub Actions

A deployment workflow is already included at:

`.github/workflows/deploy-pages.yml`

1. Create a new public GitHub repository.
2. Upload or push all files in this folder to the repository's `main` branch.
3. In the repository, go to **Settings → Pages**.
4. Under **Build and deployment**, select **GitHub Actions** as the source.
5. Push a change to `main`, or open the **Actions** tab and run the workflow manually.
6. After deployment, GitHub will provide the public website address.

A project website usually uses this format:

`https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`

## Main files

- `index.html` — page structure and visible wording
- `styles.css` — design, spacing, colors, mobile layout, and popup styling
- `script.js` — plant catalog data and interactive detail window
- `assets/` — plant illustrations or future photos
- `.github/workflows/deploy-pages.yml` — GitHub Actions deployment
- `.nojekyll` — tells GitHub Pages to serve the files directly
