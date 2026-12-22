# content-agency-v1

Landing page for Signal Creative, a performance content agency for B2B service businesses.
Plain HTML, CSS and JavaScript. There is nothing to install or build.

| File | What it holds |
| --- | --- |
| `index.html` | The page and nearly all of its text |
| `styles.css` | Colors, type and layout. Brand colors are at the top |
| `script.js` | The sample ads. Edit the words in `BUSINESSES` |
| `thank-you.html` | Shown after someone sends the form |
| `netlify.toml` | Netlify settings |

## See it on your computer
Double-click `index.html`.

## Swap a drawing for a real video
1. Make a `videos` folder and put the file in it, for example `videos/podcast.mp4`.
2. In `script.js`, find that format in `FORMATS` and set `video: "videos/podcast.mp4"`.

## Turn on the form
In Netlify, open the project, go to Forms and enable form detection, then deploy again.
Set up an email notification there too, so new requests reach your inbox.
