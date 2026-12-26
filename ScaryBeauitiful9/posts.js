// YOUR POSTS LIVE HERE.
// To add one, copy a { ... } block, paste it at the top and change the values.
//
//   slug     the address of the post: lowercase, hyphens, no spaces, never repeated
//   date     year-month-day
//   tag      the topic. A new tag gets its own filter button automatically
//   summary  one or two sentences for the home page
//   body     the post, written in HTML between the backticks ( ` )

const posts = [
  {
    slug: "add-a-post",
    title: "How to add a post to this blog",
    date: "2026-12-25",
    tag: "Site notes",
    summary: "Open one file, copy one block, change the words. Here is each step.",
    body: `
      <p>Every post on this site is one block in a file called <strong>posts.js</strong>.</p>
      <h2>Copy a block</h2>
      <p>Copy everything from an opening brace to its closing brace and comma. Paste it at the top of the list.</p>
      <pre><code>{
  slug: "my-new-post",
  title: "My new post",
  date: "2027-01-02",
  tag: "Projects",
  summary: "What it is about.",
  body: \`&lt;p&gt;Hello.&lt;/p&gt;\`,
},</code></pre>
      <h2>Give it a new slug</h2>
      <p>The slug becomes the address of the post, so no two posts can share one.</p>
      <h2>Save and refresh</h2>
      <p>The home page, the topic buttons and the post page all read from the same list, so they update together.</p>
    `,
  },
  {
    slug: "start-cheap",
    title: "Start with the cheap version",
    date: "2026-12-18",
    tag: "Gear",
    summary: "Sample post. Good tools make more sense once you know what annoys you about the bad ones.",
    body: `
      <p>It is easy to spend the first month of a hobby shopping for it. Reading reviews feels like progress, and it is much safer than being bad at something.</p>
      <p>A basic kit fixes that. You find out quickly whether you like the activity or only the idea of it.</p>
      <blockquote>Upgrade the thing that got in your way, not the thing with the best reviews.</blockquote>
      <h2>A simple rule</h2>
      <p>Before buying a replacement, name the project the old one ruined. If you can't name one, keep using it.</p>
    `,
  },
  {
    slug: "thirty-minutes",
    title: "Thirty minutes counts",
    date: "2026-12-10",
    tag: "Habits",
    summary: "Sample post. A short session most evenings beats waiting for a free Saturday.",
    body: `
      <p>Free Saturdays are rare, and they come with a lot of pressure. A half hour on a Tuesday has none.</p>
      <h2>Make starting easy</h2>
      <ul>
        <li>Leave the project out where you can see it.</li>
        <li>Stop in the middle of a step, so the next one is obvious.</li>
        <li>Write down one line about what comes next.</li>
      </ul>
      <p>The last one helps most. It removes the ten minutes spent remembering where you were.</p>
    `,
  },
  {
    slug: "keep-the-failures",
    title: "Keep the first one, even if it is bad",
    date: "2026-12-02",
    tag: "Projects",
    summary: "Sample post. The first attempt is the only honest way to measure the tenth.",
    body: `
      <p>The first attempt usually ends up in the trash. That is a shame, because progress is slow enough that you stop noticing it.</p>
      <p>Keep one early piece on a shelf. Put the date on it. When you feel stuck, set the newest one beside it.</p>
      <h2>Write down what went wrong</h2>
      <p>A sentence is enough. In a few months, that list of mistakes is the most useful thing you own.</p>
    `,
  },
];
