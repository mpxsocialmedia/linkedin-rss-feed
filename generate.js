const fs = require('fs');

const data = JSON.parse(fs.readFileSync('posts.json'));
const posts = data.posts;

let rss = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
<channel>
<title>LinkedIn Posts</title>
<link>https://mpxsocialmedia.github.io/linkedin-rss-feed/</link>
<description>Latest LinkedIn Posts</description>`;

posts.forEach(post => {
  rss += `
  <item>
    <title><![CDATA[${post.title}]]></title>
    <description><![CDATA[${post.description}]]></description>
    <link>${post.link}</link>
    <pubDate>${new Date(post.date).toUTCString()}</pubDate>
  </item>`;
});

rss += `
</channel>
</rss>`;

fs.writeFileSync('feed.xml', rss);
