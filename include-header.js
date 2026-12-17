const headerContainer = document.getElementById("site-header");

if (headerContainer) {
  fetch("./header.html")
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Header request failed: ${response.status}`);
      }

      return response.text();
    })
    .then((headerHtml) => {
      headerContainer.innerHTML = headerHtml;

      const currentPage = window.location.pathname.split("/").pop().replace(".html", "");
      const currentLink = headerContainer.querySelector(`[data-page="${currentPage}"]`);

      if (currentLink) {
        currentLink.setAttribute("aria-current", "page");
      }
    })
    .catch((error) => {
      console.error("Unable to load the shared site header:", error);
    });
}
