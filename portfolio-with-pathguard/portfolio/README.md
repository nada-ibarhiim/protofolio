# Nada Ibrahim Sayed, portfolio

Plain HTML, CSS and JavaScript. No install, no build step: open `index.html`,
or upload the folder to any static host (GitHub Pages, Netlify, Vercel).

## Make it yours: `js/config.js`
Name, title, bio, email, phone, location, social links, skills, projects,
certificates, education and experience, articles. Replace every [bracketed]
placeholder, then set `showSampleTags: false`.

## Images
| What | Put the file in | Then |
|---|---|---|
| Your photo (4:5) | `assets/profile.jpg` | nothing else, it is picked up automatically |
| Project previews (16:9) | `assets/projects/` | set `image` on the project |
| Certificates | `assets/certificates/` | set `image` on the certificate |
| Resume | `assets/` | set `resumeUrl` |

## Contact form
With `formEndpoint: ""` the form validates, then opens the visitor's email app.
To receive messages directly, create a form at a service such as Formspree and
paste its URL into `formEndpoint`. The browser-side validation does not protect
the endpoint; keep the service's spam filtering on.

## Theme
Light and dark. Colours are variables in `css/styles.css`; the switch and falling dots are in `js/theme.js`.

## Files
`js/config.js` content · `js/components.js` cards and icons · `js/eyes.js` hero eyes ·
`js/effects.js` particles · `js/portrait.js` photo reveal · `js/app.js` behaviour

`python3 build.py` optionally bundles everything into `dist/portfolio.html`.
