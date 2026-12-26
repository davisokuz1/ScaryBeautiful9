# Off Hours

A small blog built with plain HTML, CSS and JavaScript. No framework, no build step.

## Run it

Double-click `index.html`. In VS Code, the Live Server extension refreshes the page each time you save.

## Files

| File | What it does |
| --- | --- |
| `index.html` | Home page |
| `post.html` | Template used by every post |
| `about.html` | About page |
| `style.css` | Colors, type and layout |
| `posts.js` | Your posts |
| `main.js` | Builds the post list, search, topic filter and post page |

## Make it yours

1. Replace "Off Hours" in the three HTML files and in `main.js`.
2. Rewrite the headline in `index.html` and the text in `about.html`.
3. Change the colors at the top of `style.css`.
4. Replace the sample posts in `posts.js`, then the footer line in the HTML files.

## Build next, easiest first

1. **Photos in posts.** Make an `images` folder and use `<img src="images/name.jpg" alt="What it shows">` in a post body.
2. **Tags on the post page.** Show `post.tag` beside the date.
3. **Dark mode button.** Set `document.documentElement.dataset.theme` to `"dark"` or `"light"`. The CSS already responds to it. Save the choice in `localStorage`.
4. **Shareable filters.** Put the chosen tag in the address, so a link can open the home page already filtered.
5. **Markdown posts.** Keep each post in its own `.md` file and load it with `fetch()`. This one needs Live Server, because browsers block `fetch()` on double-clicked files.

## Put it online with GitHub Pages

1. Create a public GitHub repository and push these files to the `main` branch.
2. In the repository, open Settings, then Pages.
3. Choose "Deploy from a branch", then `main` and `/ (root)`, and save.
4. After a minute or two, the site is at `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.
