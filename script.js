(() => {
  "use strict";

  const data = window.profileData || profileData;
  const $ = (selector) => document.querySelector(selector);

  const escapeHTML = (value = "") => String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

  const safeURL = (value = "") => {
    if (!value) return "";
    try {
      const parsed = new URL(value, window.location.href);
      return ["http:", "https:", "mailto:"].includes(parsed.protocol) ? parsed.href : "";
    } catch {
      return "";
    }
  };

  const setText = (selector, value) => {
    const node = $(selector);
    if (node) node.textContent = value;
  };

  const setSectionVisibility = (sectionSelector, hasContent) => {
    const section = $(sectionSelector);
    if (section) section.hidden = !hasContent;
  };

  const renderLinks = (links = []) => links
    .map((link) => ({ ...link, safe: safeURL(link.url) }))
    .filter((link) => link.safe)
    .map((link) => `<a href="${escapeHTML(link.safe)}" target="_blank" rel="noreferrer">${escapeHTML(link.label)}</a>`)
    .join("");

  const renderRows = (items = [], tableClass = "detail-table") => {
    if (!items.length) return "";
    return `
      <table class="${tableClass}">
        <tbody>
          ${items.map((item) => `
            <tr>
              <th>${escapeHTML(item.date)}</th>
              <td>${escapeHTML(item.text)}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>`;
  };

  const renderEntry = (item, kind) => {
    const imageURL = safeURL(item.image);
    const title = escapeHTML(item.title);
    const meta = kind === "publication" ? item.authors : item.meta;
    const venue = kind === "publication" ? item.venue : "";

    return `
      <article class="entry">
        ${imageURL ? `
          <div class="entry-image">
            <img src="${escapeHTML(imageURL)}" alt="Preview for ${title}" loading="lazy">
          </div>` : ""}
        <div class="entry-body">
          <h3 class="entry-title">${title}</h3>
          ${meta ? `<p class="entry-meta">${escapeHTML(meta)}</p>` : ""}
          ${venue ? `<p class="entry-venue">${escapeHTML(venue)}</p>` : ""}
          ${item.description ? `<p class="entry-description">${escapeHTML(item.description)}</p>` : ""}
          ${item.links?.length ? `<div class="entry-links">${renderLinks(item.links)}</div>` : ""}
        </div>
      </article>`;
  };

  function renderProfile() {
    const displayName = data.chineseName ? `${data.name} | ${data.chineseName}` : data.name;
    document.title = data.name;
    setText("#profile-name", displayName);
    setText("#footer-name", data.name);

    const photo = $("#profile-photo");
    if (photo) {
      photo.src = safeURL(data.photo) || "assets/profile-placeholder.svg";
      photo.alt = `Portrait of ${data.name}`;
    }

    const bio = $("#bio");
    if (bio) {
      bio.innerHTML = (data.bio || [])
        .map((paragraph) => `<p>${escapeHTML(paragraph)}</p>`)
        .join("");
    }

    const email = $("#email-link");
    if (email) {
      email.textContent = data.email;
      email.href = `mailto:${data.email}`;
    }

    const links = $("#profile-links");
    if (links) {
      const allLinks = [
        { label: "Email", url: `mailto:${data.email}` },
        ...(data.links || [])
      ];
      links.innerHTML = renderLinks(allLinks);
    }
  }

  function renderSections() {
    const news = $("#news-list");
    if (news) news.innerHTML = renderRows(data.news || [], "news-table");
    setSectionVisibility("#news-section", Boolean(data.news?.length));

    const interests = $("#research-interests");
    if (interests) interests.textContent = (data.researchInterests || []).join(" · ");
    setSectionVisibility("#research-section", Boolean(data.researchInterests?.length));

    const publications = $("#publication-list");
    if (publications) {
      publications.innerHTML = data.publications?.length
        ? data.publications.map((item) => renderEntry(item, "publication")).join("")
        : '<p class="empty-state">No publications are listed yet. Future papers and preprints will appear here.</p>';
    }

    const projects = $("#project-list");
    if (projects) projects.innerHTML = (data.projects || []).map((item) => renderEntry(item, "project")).join("");
    setSectionVisibility("#projects-section", Boolean(data.projects?.length));

    const education = $("#education-list");
    if (education) education.innerHTML = renderRows(data.education || []);
    setSectionVisibility("#education-section", Boolean(data.education?.length));

    const experience = $("#experience-list");
    if (experience) experience.innerHTML = renderRows(data.experience || []);
    setSectionVisibility("#experience-section", Boolean(data.experience?.length));

    const awards = $("#awards-list");
    if (awards) awards.innerHTML = (data.awards || []).map((item) => `<li>${escapeHTML(item)}</li>`).join("");
    setSectionVisibility("#awards-section", Boolean(data.awards?.length));
  }

  function updateMetadata() {
    const canonicalURL = "https://wangzhiyi1212.github.io/";
    const schema = $("#person-schema");
    if (schema) {
      schema.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Person",
        name: data.name,
        url: canonicalURL,
        email: data.email,
        affiliation: {
          "@type": "Organization",
          name: data.affiliation
        },
        sameAs: (data.links || []).map((link) => safeURL(link.url)).filter(Boolean)
      });
    }
  }

  renderProfile();
  renderSections();
  updateMetadata();
  setText("#current-year", new Date().getFullYear());
})();
