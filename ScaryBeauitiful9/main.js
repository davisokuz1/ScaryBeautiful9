// This file runs on the home page and the post page.
// It reads the `posts` list from posts.js and turns it into HTML.

// ---------- Helpers ----------

// "2026-12-25" becomes "December 25, 2026"
function formatDate(text) {
  const [year, month, day] = text.split("-").map(Number);
  // JavaScript counts months from 0, so December is 11.
  return new Date(year, month - 1, day).toLocaleDateString("en-US", {
    year: "numeric", month: "long", day: "numeric",
  });
}

// Remove the HTML tags so we can count or search only the words.
function plainText(html) {
  return html.replace(/<[^>]*>/g, " ");
}

// People read roughly 200 words a minute.
function readingTime(html) {
  const words = plainText(html).trim().split(/\s+/).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
}

// Newest first. The dates sort correctly as text because the year comes first.
const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));

// ---------- Home page ----------

const list = document.getElementById("post-list");
if (list) {
  const search = document.getElementById("search");
  const tagBar = document.getElementById("tags");
  const empty = document.getElementById("empty");
  let activeTag = "All";

  // A Set drops duplicates, so each tag gets one button.
  const tags = ["All", ...new Set(posts.map((post) => post.tag))];

  for (const tag of tags) {
    const button = document.createElement("button");
    button.textContent = tag;
    button.addEventListener("click", () => {
      activeTag = tag;
      showPosts();
    });
    tagBar.append(button);
  }

  function showPosts() {
    const query = search.value.trim().toLowerCase();

    const matches = sorted.filter((post) => {
      const words = `${post.title} ${post.summary} ${plainText(post.body)}`.toLowerCase();
      const tagFits = activeTag === "All" || post.tag === activeTag;
      return tagFits && words.includes(query);
    });

    list.innerHTML = matches.map((post) => `
      <article class="post-card">
        <div class="meta">
          <span>${formatDate(post.date)}</span>
          <span>${post.tag}</span>
        </div>
        <div>
          <h3><a href="post.html#${post.slug}">${post.title}</a></h3>
          <p>${post.summary}</p>
        </div>
      </article>`).join("");

    empty.textContent = matches.length ? "" : "No posts match. Try another word or choose All.";

    for (const button of tagBar.children) {
      button.setAttribute("aria-pressed", button.textContent === activeTag);
    }
  }

  search.addEventListener("input", showPosts);
  showPosts();
}

// ---------- Post page ----------

const page = document.getElementById("post");
if (page) {
  function showPost() {
    const slug = location.hash.slice(1); // "#start-cheap" becomes "start-cheap"
    const index = sorted.findIndex((post) => post.slug === slug);

    if (index === -1) {
      page.innerHTML = `
        <div class="post-top"><div class="wrap"><h1>Post not found</h1></div></div>
        <div class="wrap prose"><p>Check the address, or <a href="index.html">see all posts</a>.</p></div>`;
      return;
    }

    const post = sorted[index];
    const newer = sorted[index - 1];
    const older = sorted[index + 1];
    document.title = `${post.title} | ScaryBeauitful9`;

    page.innerHTML = `
      <article>
        <div class="post-top"><div class="wrap">
          <h1>${post.title}</h1>
          <p>${formatDate(post.date)}, ${readingTime(post.body)}</p>
        </div></div>
        <div class="wrap prose">${post.body}</div>
      </article>
      <nav class="wrap more" aria-label="More posts">
        ${older ? `<a href="#${older.slug}">Older: ${older.title}</a>` : "<span></span>"}
        ${newer ? `<a href="#${newer.slug}">Newer: ${newer.title}</a>` : ""}
      </nav>`;
    window.scrollTo(0, 0);
  }

  window.addEventListener("hashchange", showPost);
  showPost();
}
