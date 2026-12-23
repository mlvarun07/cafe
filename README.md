# Moonlight Café — 3D Café Website

A responsive café landing page built with HTML, CSS, JavaScript and Three.js. The hero section contains an interactive 3D coffee cup: drag to rotate and use the mouse wheel to zoom.

## Run locally in VS Code

1. Install [Visual Studio Code](https://code.visualstudio.com/).
2. Extract this project folder.
3. Open the `moonlight-cafe` folder in VS Code.
4. Install the **Live Server** extension.
5. Right-click `index.html` → **Open with Live Server**.
6. Keep an internet connection: Three.js and Google Fonts load from CDNs.

> Do not open `index.html` by double-clicking it. Run it through Live Server so the JavaScript module can load correctly.

## Publish with GitHub Pages

1. Sign in at [GitHub](https://github.com/) and create a new public repository named `moonlight-cafe`.
2. In VS Code, open Terminal → New Terminal and run:

```bash
git init
git add .
git commit -m "Create Moonlight Cafe website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/moonlight-cafe.git
git push -u origin main
```

3. Replace `YOUR-USERNAME` with your GitHub username.
4. On GitHub, open the repository → **Settings** → **Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch `main`, folder `/ (root)`, then click **Save**.
7. Wait for the deployment and open the Pages URL shown there.

## Customize before publishing

- Change the café name and text in `index.html`.
- Update menu items and prices in the Menu section. The sample menu currently includes coffee, cake, croissants, avocado toast, pancakes, a grilled sandwich, pizza and a sundae.
- Replace the sample address, hours, email and phone number.
- Replace the Unsplash image URLs with your own café photos if available.
- Update the reservation email link. It currently opens the visitor's email app; it is not a real booking system.

## Project structure

```text
moonlight-cafe/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Notes

- The 3D cup is modelled from Three.js geometry, so no separate 3D model download is required.
- This is a front-end demo. It does not include payment, authentication, table availability, or a backend.
- Use your own licensed images and real business details before commercial use.
