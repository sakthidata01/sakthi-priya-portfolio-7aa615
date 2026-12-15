# Sakthi Priya — Personal Portfolio

A single-page personal portfolio for **Sakthi Priya**, a second-year B.Tech Information Technology student at St. Joseph's Institute of Technology, Chennai. It uses a black-and-gold design with golden light sweeps and drifting gold dust. The hero is text-only, with the name and introduction on the left.

## Sections

1. **Home / Hero**: name, role, introduction, "Explore My Work" (scrolls to Projects) and "Resume" (opens an in-page PDF viewer with Download and Open options)
2. **A Little About Me**: short introduction, "What I Believe", highlights and personal info
3. **My Academic Journey**: a vertical timeline of B.Tech, Class XII and Class X
4. **My Skills & Interests**: Programming & Web, Tools & Platforms, Technical Interests
5. **Ideas Into Impact**: four project cards (CloudLearn, SecureBank, Data Redundancy Management System, SkillPath AI, which is in progress) with expandable details
6. **Let's Connect**: LinkedIn, GitHub and Email cards, plus the footer

## Tech

- HTML5, CSS3 and vanilla JavaScript. No framework, no build step, no backend.
- Google Fonts (Schibsted Grotesk and Figtree).
- Skill icons from [Devicon](https://devicon.dev/) (MIT), stored locally in `assets/icons/`.

## Files

```
index.html                    page markup (all content lives here)
style.css                     theme, layout, responsive rules, animations
script.js                     nav, scroll reveal, project toggles, resume viewer, gold dust canvas
assets/Sakthi-Priya-Resume.pdf resume used by the Resume buttons
assets/icons/                 skill logos
assets/favicon.svg            SP monogram
```

## Run locally

No install is needed. Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
# or
python3 -m http.server 8000
```

## Editing content

- **Links:** the LinkedIn, GitHub and email links are plain `href`s in `index.html`. Search for `EDIT:` comments, or search for `linkedin.com`, `github.com/sakthidata01` or `mailto:`.
- **Resume:** replace `assets/Sakthi-Priya-Resume.pdf` with a new file of the same name.
- **Colours:** the CSS variables at the top of `style.css` (`--gold`, `--bg` and the others).

## Deploying

- **Netlify:** `netlify.toml` publishes the project root with no build command.
- **Amazon S3:** upload `index.html`, `style.css`, `script.js` and the `assets/` folder to a bucket, turn on *Static website hosting* and set `index.html` as the index document. All paths are relative, so it also works from a sub-folder.
