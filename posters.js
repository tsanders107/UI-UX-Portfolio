/*
 * ADD MORE POSTERS
 * Put the PDF and a JPG/PNG preview in posters/, then add an entry below.
 * For a sequence, use one cover entry linked to the complete multipage PDF.
 * To show pages separately instead, add an entry for each page and set page.
 * Gallery cards and the design count update automatically.
 */
const posters = [
  {
    title: "Courier New Typography",
    category: "Typography / Poster",
    description: "An exploration of Courier New through scale, diagonal composition, and letterforms.",
    preview: "posters/typography-poster-1.jpg",
    pdf: "posters/typography-poster.pdf",
    page: 1
  },
  {
    title: "Custom Livestock Shelters",
    category: "Advertising / Poster",
    description: "A promotional design for customizable livestock shelters.",
    preview: "posters/livestock-shelters-1.jpg",
    pdf: "posters/livestock-shelters.pdf",
    page: 1
  },
  {
    title: "The Soda Bar",
    category: "Event / Menu",
    description: "A drinks menu featuring a collection of signature soda combinations.",
    preview: "posters/soda-and-ice-cream-menus-1.jpg",
    pdf: "posters/soda-and-ice-cream-menus.pdf",
    page: 1
  },
  {
    title: "Rich Farm Ice Cream",
    category: "Event / Menu",
    description: "A companion menu highlighting the event’s ice cream flavors.",
    preview: "posters/soda-and-ice-cream-menus-2.jpg",
    pdf: "posters/soda-and-ice-cream-menus.pdf",
    page: 2
  },
  {
    title: "Trampoline Installation",
    category: "Advertising / Poster",
    description: "A service poster combining installation details with a clear call to action.",
    preview: "posters/trampoline-installation-1.jpg",
    pdf: "posters/trampoline-installation.pdf",
    page: 1
  },
  {
    title: "Motions of a Hidden Fire",
    category: "Editorial Design / 8-page Collection",
    description: "An eight-page design sequence. Open the PDF to explore the complete collection in order.",
    preview: "posters/mohf-cover.jpg",
    pdf: "posters/mohf-collection.pdf",
    page: 1
  }

];

const gallery = document.getElementById("poster-gallery");
document.getElementById("poster-count").textContent = `${posters.length} designs`;

posters.forEach((poster, index) => {
  const card = document.createElement("article");
  card.className = "poster-card";

  const pdfUrl = `${poster.pdf}#page=${poster.page || 1}`;
  const previewLink = document.createElement("a");
  previewLink.className = "poster-card__preview";
  previewLink.href = pdfUrl;
  previewLink.target = "_blank";
  previewLink.rel = "noopener";
  previewLink.setAttribute("aria-label", `Open ${poster.title} PDF (opens in a new tab)`);

  const image = document.createElement("img");
  image.src = poster.preview;
  image.alt = `${poster.title} design`;
  image.loading = index < 2 ? "eager" : "lazy";
  previewLink.appendChild(image);

  const category = document.createElement("p");
  category.className = "poster-card__category";
  category.textContent = poster.category;

  const title = document.createElement("h2");
  title.textContent = poster.title;

  const description = document.createElement("p");
  description.className = "poster-card__description";
  description.textContent = poster.description;

  const link = document.createElement("a");
  link.className = "card__link";
  link.href = pdfUrl;
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = "View PDF";
  link.setAttribute("aria-label", `View ${poster.title} PDF (opens in a new tab)`);

  card.append(previewLink, category, title, description, link);
  gallery.appendChild(card);
});
