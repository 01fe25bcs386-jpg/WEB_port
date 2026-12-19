/**
 * Renders the portfolio from data/profile.js (window.PORTFOLIO_DATA)
 * and provides an optional in-browser editor to preview edits and
 * export an updated data/profile.js file.
 */
(function () {
  "use strict";

  const STORAGE_KEY = "ankit_portfolio_preview_v2";

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadPortfolioData() {
    const baseData = deepClone(window.PORTFOLIO_DATA || {});
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return baseData;
      const parsed = JSON.parse(saved);
      if (parsed && typeof parsed === "object" && parsed.hero && parsed.about) {
        return parsed;
      }
    } catch (err) {
      console.warn("Could not read saved preview:", err);
    }
    return baseData;
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === "string") node.textContent = text;
    return node;
  }

  function setText(id, value) {
    const node = document.getElementById(id);
    if (node && typeof value === "string") {
      node.textContent = value;
    }
  }

  function clearChildren(node) {
    while (node && node.firstChild) {
      node.removeChild(node.firstChild);
    }
  }

  function isSafeUrl(url) {
    if (!url || typeof url !== "string") return false;
    const trimmed = url.trim();
    return (
      trimmed.startsWith("https://") ||
      trimmed.startsWith("http://") ||
      trimmed.startsWith("mailto:") ||
      trimmed.startsWith("#")
    );
  }

  function renderPortfolio(data) {
    // Meta & Brand
    if (data.meta) {
      document.title = data.meta.pageTitle || document.title;
      setText("brand-label", data.meta.brandLabel);
      setText("footer-brand", data.meta.copyrightName);
      setText("footer-note", data.meta.footerNote);
    }

    // Hero
    if (data.hero) {
      setText("hero-eyebrow", data.hero.eyebrow);
      setText("hero-greeting", data.hero.greeting);
      setText("hero-role", data.hero.role);
      setText("hero-tagline", data.hero.tagline);

      const primaryCta = document.getElementById("hero-primary-cta");
      if (primaryCta && data.hero.primaryCta) {
        primaryCta.textContent = data.hero.primaryCta.label;
        primaryCta.setAttribute("href", data.hero.primaryCta.href || "#projects");
      }

      const secondaryCta = document.getElementById("hero-secondary-cta");
      if (secondaryCta && data.hero.secondaryCta) {
        secondaryCta.textContent = data.hero.secondaryCta.label;
        secondaryCta.setAttribute("href", data.hero.secondaryCta.href || "#about");
      }

      const quickFacts = document.getElementById("hero-quick-facts");
      clearChildren(quickFacts);
      (data.hero.quickFacts || []).forEach((fact) => {
        const wrapper = el("div", "quick-fact");
        wrapper.appendChild(el("dt", "", fact.label));
        wrapper.appendChild(el("dd", "", fact.value));
        quickFacts.appendChild(wrapper);
      });
    }

    // About Me & Academic Info (#AFDDE5 selected card)
    if (data.about) {
      setText("about-eyebrow", data.about.eyebrow);
      setText("about-heading", data.about.heading);

      const paragraphsContainer = document.getElementById("about-paragraphs");
      clearChildren(paragraphsContainer);
      (data.about.paragraphs || []).forEach((text) => {
        if (text && text.trim()) {
          paragraphsContainer.appendChild(el("p", "", text));
        }
      });

      setText("academic-title", data.about.academicTitle);
      setText("academic-subtitle", data.about.academicSubtitle);

      const detailsContainer = document.getElementById("academic-details");
      clearChildren(detailsContainer);
      (data.about.academicDetails || []).forEach((item) => {
        const row = el("div");
        row.appendChild(el("dt", "", item.label));
        row.appendChild(el("dd", "", item.value));
        detailsContainer.appendChild(row);
      });

      // Keep footer academic summary consistent with profile data
      const byLabel = {};
      (data.about.academicDetails || []).forEach((item) => {
        byLabel[item.label.toLowerCase()] = item.value;
      });
      const footerParts = [
        byLabel["usn"],
        byLabel["roll number"] ? `Roll No. ${byLabel["roll number"]}` : "",
        byLabel["division"] ? `Division ${byLabel["division"]}` : "",
        byLabel["department"]
      ].filter(Boolean);
      if (footerParts.length) {
        setText("footer-meta", footerParts.join(" · "));
      }
    }

    // Technical Interests
    if (data.interests) {
      setText("interests-eyebrow", data.interests.eyebrow);
      setText("interests-heading", data.interests.heading);
      setText("interests-subtitle", data.interests.subtitle);

      const grid = document.getElementById("interests-grid");
      clearChildren(grid);
      (data.interests.items || []).forEach((item, index) => {
        const card = el("article", item.highlight ? "card card-accent-info" : "card");
        card.appendChild(el("span", "simple-card-index", `0${index + 1}`));
        card.appendChild(el("h3", "card-title", item.title));
        card.appendChild(el("p", "body-copy", item.description));
        grid.appendChild(card);
      });
    }

    // Skills & Technologies
    if (data.skills) {
      setText("skills-eyebrow", data.skills.eyebrow);
      setText("skills-heading", data.skills.heading);
      setText("skills-subtitle", data.skills.subtitle);

      const grid = document.getElementById("skills-grid");
      clearChildren(grid);
      (data.skills.groups || []).forEach((group) => {
        const card = el("article", "card");
        card.appendChild(el("h3", "card-title", group.title));
        card.appendChild(el("p", "card-subtitle", group.description));

        const tagRow = el("div", "tag-row");
        (group.items || []).forEach((skill) => {
          if (skill && skill.trim()) {
            tagRow.appendChild(el("span", "tag", skill.trim()));
          }
        });
        card.appendChild(tagRow);
        grid.appendChild(card);
      });
    }

    // Current Project: CampusCare
    if (data.projects && data.projects.featured) {
      const proj = data.projects.featured;
      setText("projects-eyebrow", data.projects.eyebrow);
      setText("projects-heading", data.projects.heading);
      setText("projects-subtitle", data.projects.subtitle);

      setText("project-badge", proj.badge);
      setText("project-title", proj.title);
      setText("project-tagline", proj.tagline);
      setText("project-summary", proj.summary);
      setText("project-problem", proj.problem);
      setText("project-approach", proj.approach);

      const featuresList = document.getElementById("project-features");
      clearChildren(featuresList);
      (proj.plannedFeatures || []).forEach((feat) => {
        featuresList.appendChild(el("li", "", feat));
      });

      const focusRow = document.getElementById("project-focus-areas");
      clearChildren(focusRow);
      (proj.focusAreas || []).forEach((area) => {
        focusRow.appendChild(el("span", "tag", area));
      });

      const linksRow = document.getElementById("project-links");
      clearChildren(linksRow);
      const repoUrl = proj.links && proj.links.repoUrl ? proj.links.repoUrl.trim() : "";
      const demoUrl = proj.links && proj.links.demoUrl ? proj.links.demoUrl.trim() : "";

      if (isSafeUrl(repoUrl)) {
        const repoLink = el("a", "btn btn-primary btn-sm", "View Source Code");
        repoLink.href = repoUrl;
        repoLink.target = "_blank";
        repoLink.rel = "noopener noreferrer";
        linksRow.appendChild(repoLink);
      } else {
        linksRow.appendChild(
          el("span", "btn btn-disabled btn-sm", (proj.links && proj.links.repoLabel) || "Source Code (Coming Soon)")
        );
      }

      if (isSafeUrl(demoUrl)) {
        const demoLink = el("a", "btn btn-secondary btn-sm", "Open Live Demo");
        demoLink.href = demoUrl;
        demoLink.target = "_blank";
        demoLink.rel = "noopener noreferrer";
        linksRow.appendChild(demoLink);
      } else {
        linksRow.appendChild(
          el("span", "btn btn-disabled btn-sm", (proj.links && proj.links.demoLabel) || "Live Demo (Coming Soon)")
        );
      }

      // Selected #AFDDE5 Info Card for Project Snapshot
      if (proj.infoCard) {
        setText("project-info-title", proj.infoCard.title);
        const rowsContainer = document.getElementById("project-info-rows");
        clearChildren(rowsContainer);
        (proj.infoCard.rows || []).forEach((item) => {
          const row = el("div");
          row.appendChild(el("dt", "", item.label));
          row.appendChild(el("dd", "", item.value));
          rowsContainer.appendChild(row);
        });
        setText("project-info-note", proj.infoCard.note);
      }
    }

    // Learning & Career Interests
    if (data.learning) {
      setText("learning-eyebrow", data.learning.eyebrow);
      setText("learning-heading", data.learning.heading);
      setText("learning-subtitle", data.learning.subtitle);

      const grid = document.getElementById("learning-grid");
      clearChildren(grid);
      (data.learning.cards || []).forEach((cardData) => {
        const card = el("article", cardData.selected ? "card card-accent-info" : "card");
        if (cardData.selected) {
          const pillRow = el("div", "card-head-row");
          pillRow.appendChild(el("h3", "card-title", cardData.title));
          pillRow.appendChild(el("span", "info-pill", "Focus"));
          card.appendChild(pillRow);
        } else {
          card.appendChild(el("h3", "card-title", cardData.title));
        }
        card.appendChild(el("p", "body-copy", cardData.description));
        grid.appendChild(card);
      });
    }

    // Contact
    if (data.contact) {
      setText("contact-eyebrow", data.contact.eyebrow);
      setText("contact-heading", data.contact.heading);
      setText("contact-subtitle", data.contact.subtitle);
      setText("contact-note", data.contact.note);

      const linksContainer = document.getElementById("contact-links");
      clearChildren(linksContainer);

      const entries = [
        {
          label: "Email",
          value: data.contact.email ? data.contact.email.trim() : "",
          href: data.contact.email ? `mailto:${data.contact.email.trim()}` : "",
          placeholder: "Add your email in data/profile.js"
        },
        {
          label: "GitHub",
          value: data.contact.github ? data.contact.github.trim() : "",
          href: data.contact.github
            ? data.contact.github.trim().startsWith("http")
              ? data.contact.github.trim()
              : `https://github.com/${data.contact.github.trim()}`
            : "",
          placeholder: "Add your GitHub URL in data/profile.js"
        }
      ];

      entries.forEach((entry) => {
        if (entry.value && isSafeUrl(entry.href)) {
          const link = el("a", "contact-item");
          link.href = entry.href;
          if (!entry.href.startsWith("mailto:")) {
            link.target = "_blank";
            link.rel = "noopener noreferrer";
          }
          link.appendChild(el("span", "contact-item-label", entry.label));
          link.appendChild(el("span", "contact-item-value", entry.value.replace(/^https?:\/\//, "")));
          linksContainer.appendChild(link);
        } else {
          const box = el("div", "contact-item contact-item-placeholder");
          box.appendChild(el("span", "contact-item-label", entry.label));
          box.appendChild(el("span", "contact-item-value", entry.placeholder));
          linksContainer.appendChild(box);
        }
      });
    }
  }

  // Mobile Menu
  function setupNavigation() {
    const toggle = document.getElementById("nav-toggle");
    const nav = document.getElementById("site-nav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });

    // Active section highlight on scroll
    const navLinks = Array.from(nav.querySelectorAll("a[href^='#']"));
    const sections = navLinks
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === id);
            });
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      sections.forEach((sec) => observer.observe(sec));
    }
  }

  // In-browser Quick Editor Drawer
  function setupEditor(stateRef) {
    const openBtn = document.getElementById("open-editor-btn");
    const closeBtn = document.getElementById("close-editor-btn");
    const backdrop = document.getElementById("editor-backdrop");
    const drawer = document.getElementById("editor-drawer");
    const form = document.getElementById("editor-form");
    const exportBtn = document.getElementById("export-config-btn");
    const resetBtn = document.getElementById("reset-config-btn");
    const status = document.getElementById("editor-status");

    if (!openBtn || !drawer || !form) return;

    function populateForm(data) {
      const skillsById = {};
      ((data.skills && data.skills.groups) || []).forEach((g) => {
        skillsById[g.id] = (g.items || []).join(", ");
      });

      form.elements["hero.greeting"].value = (data.hero && data.hero.greeting) || "";
      form.elements["hero.role"].value = (data.hero && data.hero.role) || "";
      form.elements["hero.tagline"].value = (data.hero && data.hero.tagline) || "";

      form.elements["about.heading"].value = (data.about && data.about.heading) || "";
      const paras = (data.about && data.about.paragraphs) || [];
      form.elements["about.p1"].value = paras[0] || "";
      form.elements["about.p2"].value = paras[1] || "";
      form.elements["about.p3"].value = paras[2] || "";

      form.elements["skills.programming"].value = skillsById.programming || "";
      form.elements["skills.web"].value = skillsById.web || "";
      form.elements["skills.tools"].value = skillsById.tools || "";

      const proj = (data.projects && data.projects.featured) || {};
      form.elements["project.summary"].value = proj.summary || "";
      form.elements["project.repoUrl"].value = (proj.links && proj.links.repoUrl) || "";
      form.elements["project.demoUrl"].value = (proj.links && proj.links.demoUrl) || "";

      form.elements["contact.email"].value = (data.contact && data.contact.email) || "";
      form.elements["contact.github"].value = (data.contact && data.contact.github) || "";
    }

    function readFormIntoData(target) {
      const next = deepClone(target);
      next.hero.greeting = form.elements["hero.greeting"].value.trim();
      next.hero.role = form.elements["hero.role"].value.trim();
      next.hero.tagline = form.elements["hero.tagline"].value.trim();

      next.about.heading = form.elements["about.heading"].value.trim();
      next.about.paragraphs = [
        form.elements["about.p1"].value.trim(),
        form.elements["about.p2"].value.trim(),
        form.elements["about.p3"].value.trim()
      ].filter(Boolean);

      const parseList = (str) =>
        str
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);

      (next.skills.groups || []).forEach((g) => {
        if (g.id === "programming") g.items = parseList(form.elements["skills.programming"].value);
        if (g.id === "web") g.items = parseList(form.elements["skills.web"].value);
        if (g.id === "tools") g.items = parseList(form.elements["skills.tools"].value);
      });

      next.projects.featured.summary = form.elements["project.summary"].value.trim();
      next.projects.featured.links.repoUrl = form.elements["project.repoUrl"].value.trim();
      next.projects.featured.links.demoUrl = form.elements["project.demoUrl"].value.trim();

      next.contact.email = form.elements["contact.email"].value.trim();
      next.contact.github = form.elements["contact.github"].value.trim();

      return next;
    }

    function openDrawer() {
      populateForm(stateRef.current);
      status.textContent = "";
      backdrop.hidden = false;
      drawer.hidden = false;
      document.body.style.overflow = "hidden";
    }

    function closeDrawer() {
      backdrop.hidden = true;
      drawer.hidden = true;
      document.body.style.overflow = "";
    }

    openBtn.addEventListener("click", openDrawer);
    closeBtn.addEventListener("click", closeDrawer);
    backdrop.addEventListener("click", closeDrawer);
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !drawer.hidden) {
        closeDrawer();
      }
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      stateRef.current = readFormIntoData(stateRef.current);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(stateRef.current));
      } catch (err) {
        console.warn("Could not save preview:", err);
      }
      renderPortfolio(stateRef.current);
      status.textContent = "Preview updated. Download profile.js to save permanently.";
    });

    exportBtn.addEventListener("click", () => {
      stateRef.current = readFormIntoData(stateRef.current);
      const content =
        "/**\n * Updated portfolio config — replace data/profile.js with this file.\n */\n\n" +
        "window.PORTFOLIO_DATA = " +
        JSON.stringify(stateRef.current, null, 2) +
        ";\n";
      const blob = new Blob([content], { type: "application/javascript;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "profile.js";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      status.textContent = "Downloaded profile.js! Replace data/profile.js to keep changes.";
    });

    resetBtn.addEventListener("click", () => {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch (err) {
        console.warn("Could not clear preview:", err);
      }
      stateRef.current = deepClone(window.PORTFOLIO_DATA || {});
      populateForm(stateRef.current);
      renderPortfolio(stateRef.current);
      status.textContent = "Reset to data/profile.js defaults.";
    });
  }

  // Boot
  const stateRef = { current: loadPortfolioData() };
  renderPortfolio(stateRef.current);
  setupNavigation();
  setupEditor(stateRef);
})();
