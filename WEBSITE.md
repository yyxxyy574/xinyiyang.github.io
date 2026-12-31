# Xinyi Yang · Side A / Side B

The homepage uses the existing Hugo site and Pages project path. The home page in `content/_index.md` selects `layouts/landing/vinyl.html`. The layout is standalone HTML, so you can preview this part of the site without installing Hugo.

## Preview

From the repository root, use a temporary folder to serve the same relative paths as the homepage.

```sh
preview_dir="$(mktemp -d)"
cp layouts/landing/vinyl.html "$preview_dir/index.html"
cp -R static/vinyl static/uploads "$preview_dir/"
python3 -m http.server 8000 --bind 127.0.0.1 --directory "$preview_dir"
```

Open [the local preview](http://127.0.0.1:8000/). Run the copy steps again after changing the source. For a full Hugo build use the repository's pinned extended Hugo version and run `hugo server`.

## Edit

- Update the bio, contact links, research and experience in `layouts/landing/vinyl.html`. The CV uses the existing `static/uploads/resume.pdf`. Update its visible year when replacing the PDF.
- Replace `static/vinyl/xinyi.jpg` to change the sleeve photo. It starts as the same image as the original author avatar.
- Edit `static/vinyl/journal.js` to add essays. New entries go first. The homepage features the first four. Each item has a unique, stable ASCII slug, a topic, a title, a cover name and an array of paragraphs. The cover name matches an SVG in the same directory without its extension.
- A post with slug `live` can be opened at `#b/live`. The filter bar is generated from the topics. Article navigation follows the order of the full journal.
- All four initial posts are fictional examples, explicitly marked with `example: true`. Replace their text or remove the entries before publishing personal writing. Remove the example flag only for genuine entries. Optionally add a date in YYYY-MM-DD format.
- Appearance and mobile breakpoints live in `static/vinyl/style.css`. The bundled DM Sans and Caveat fonts have their licenses in `static/vinyl/fonts.txt`.

This draft does not change the deployment workflow. Review the current affiliation and CV before publishing. The existing Pages workflow targets the main branch.
