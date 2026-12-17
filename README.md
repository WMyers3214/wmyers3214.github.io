# wmyers3214.github.io

## Shared site header

Edit [header.html](./header.html) to update the navigation bar used across the site. Each page loads it into a `<div id="site-header"></div>` placeholder using `include-header.js`.

To add the header to another page, include `<script src="./include-header.js" defer></script>` in its `<head>` and add the placeholder where the header should appear. The shared file is loaded with `fetch`, so view the site through GitHub Pages or a local web server rather than opening the HTML file directly.