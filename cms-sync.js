/* ==========================================================================
   APCREATIONZ — Non-Invasive CMS Sidecar Sync
   Fetches ./data.json (cache: 'no-store') and dynamically syncs DOM content
   without modifying script.js or style.css.
   ========================================================================== */

(() => {
  const CMS_ICONS = {
    arrow: '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 11.5L11.5 4.5M5.5 4.5H11.5V10.5"/></svg>',
    github: '<svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0.5a7.5 7.5 0 0 0-2.37 14.62c.38.07.52-.16.52-.36v-1.28c-2.1.46-2.54-1.01-2.54-1.01-.34-.88-.84-1.11-.84-1.11-.69-.47.05-.46.05-.46.76.05 1.16.78 1.16.78.68 1.16 1.78.82 2.21.63.07-.49.26-.82.48-1.01-1.68-.19-3.44-.84-3.44-3.73 0-.82.3-1.5.78-2.02-.08-.19-.34-.96.07-2 0 0 .64-.2 2.09.78a7.2 7.2 0 0 1 3.8 0c1.45-.98 2.09-.78 2.09-.78.41 1.04.15 1.81.07 2 .49.52.78 1.2.78 2.02 0 2.9-1.77 3.54-3.45 3.72.27.23.51.69.51 1.39v2.06c0 .2.14.44.52.36A7.5 7.5 0 0 0 8 0.5Z"/></svg>',
    socials: {
      github: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.02c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a10.98 10.98 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.07.78 2.15v3.19c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>',
      linkedin: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0z"/></svg>',
      instagram: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>',
      email: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
      twitter: '<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
      youtube: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.55A3.02 3.02 0 0 0 .5 6.19 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.81 3.02 3.02 0 0 0 2.12 2.14c1.88.55 9.38.55 9.38.55s7.5 0 9.38-.55a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.81zM9.75 15.02V8.98L15.5 12l-5.75 3.02z"/></svg>',
      link: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>'
    }
  };

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getByPath(obj, pathStr) {
    return String(pathStr || '')
      .split('.')
      .reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
  }

  function bindMagnetic(el) {
    if (!el || el.dataset.cmsMagneticBound) return;
    el.dataset.cmsMagneticBound = '1';
    el.addEventListener('mousemove', (e) => {
      if (window.innerWidth < 860) return;
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.18;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.22;
      el.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  }

  function bindHashScroll(el) {
    if (!el || el.dataset.cmsHashBound) return;
    const hash = el.getAttribute('href') || '';
    if (!hash.startsWith('#') || hash === '#') return;
    el.dataset.cmsHashBound = '1';
    el.addEventListener('click', (e) => {
      const target = document.querySelector(hash);
      if (!target) return;
      e.preventDefault();
      const offset = hash === '#top' ? 0 : 72;
      const top = hash === '#top' ? 0 : target.getBoundingClientRect().top + window.scrollY - offset;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: Math.max(0, top), behavior: reduced ? 'instant' : 'smooth' });
    });
  }

  function setLinkAttrs(el, href) {
    if (!el || !href) return;
    el.setAttribute('href', href);
    if (href.startsWith('#') || href.startsWith('mailto:')) {
      el.removeAttribute('target');
      el.removeAttribute('rel');
    } else {
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener noreferrer');
    }
  }

  async function syncFromDataJson() {
    let data;
    try {
      const res = await fetch(`./data.json?t=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) return;
      data = await res.json();
      if (!data || typeof data !== 'object') return;
    } catch {
      return;
    }

    // 1. Meta tags
    if (data.meta) {
      if (data.meta.title) {
        document.title = data.meta.title;
        const ogTitle = document.querySelector('meta[property="og:title"]');
        if (ogTitle) ogTitle.setAttribute('content', data.meta.title);
      }
      if (data.meta.description) {
        const descMeta = document.querySelector('meta[name="description"]');
        if (descMeta) descMeta.setAttribute('content', data.meta.description);
        const ogDesc = document.querySelector('meta[property="og:description"]');
        if (ogDesc) ogDesc.setAttribute('content', data.meta.description);
      }
      if (data.meta.author) {
        const authorMeta = document.querySelector('meta[name="author"]');
        if (authorMeta) authorMeta.setAttribute('content', data.meta.author);
      }
      if (data.meta.canonicalUrl) {
        const canonLink = document.querySelector('link[rel="canonical"]');
        if (canonLink) canonLink.setAttribute('href', data.meta.canonicalUrl);
      }
    }

    // 2. Brand, logo, favicon, preloader, navigation
    if (data.brand) {
      if (data.brand.name) {
        const brandText = document.querySelector('.brand-text');
        if (brandText) brandText.textContent = data.brand.name;

        const preloaderWord = document.querySelector('.preloader-word');
        if (preloaderWord && preloaderWord.getAttribute('aria-label') !== data.brand.name) {
          preloaderWord.setAttribute('aria-label', data.brand.name);
          preloaderWord.innerHTML = [...data.brand.name].map(ch => `<span>${escapeHtml(ch)}</span>`).join('');
        }
      }

      if (data.brand.logo) {
        const brandImg = document.querySelector('.brand-img');
        if (brandImg && brandImg.getAttribute('src') !== data.brand.logo) {
          brandImg.setAttribute('src', data.brand.logo);
        }
        if (brandImg && data.brand.name) {
          brandImg.setAttribute('alt', `${data.brand.name} Logo`);
        }
        const preLogo = document.querySelector('.preloader-logo');
        if (preLogo) {
          if (preLogo.getAttribute('src') !== data.brand.logo) preLogo.setAttribute('src', data.brand.logo);
          if (data.brand.name) preLogo.setAttribute('alt', data.brand.name);
        }
      }

      if (data.brand.favicon) {
        document.querySelectorAll('link[rel="icon"], link[rel="shortcut icon"], link[rel="apple-touch-icon"]').forEach(linkEl => {
          const curHref = (linkEl.getAttribute('href') || '').split('?')[0];
          if (curHref !== data.brand.favicon) {
            linkEl.setAttribute('href', data.brand.favicon);
          }
        });
      }

      const navEl = document.querySelector('.nav-links');
      if (navEl && Array.isArray(data.brand.navLinks)) {
        const existingLinks = Array.from(navEl.querySelectorAll('a.nav-link'));
        const matchesExisting =
          existingLinks.length === data.brand.navLinks.length &&
          existingLinks.every((a, i) =>
            a.getAttribute('href') === data.brand.navLinks[i].href &&
            a.textContent.trim() === String(data.brand.navLinks[i].label || '').trim()
          );

        if (!matchesExisting) {
          navEl.innerHTML = data.brand.navLinks
            .map(l => `<a href="${escapeHtml(l.href)}" class="nav-link">${escapeHtml(l.label)}</a>`)
            .join('');
          navEl.querySelectorAll('a[href^="#"]').forEach(bindHashScroll);
        }
      }
    }

    // 3. Hero section
    if (data.hero) {
      if (data.hero.eyebrow) {
        const eyebrowSpan = document.querySelector('.hero-eyebrow span:last-child');
        if (eyebrowSpan) eyebrowSpan.textContent = data.hero.eyebrow;
      }

      if (data.hero.portrait) {
        const portraitImg = document.querySelector('.hero-portrait-img');
        if (portraitImg && portraitImg.getAttribute('src') !== data.hero.portrait) {
          portraitImg.setAttribute('src', data.hero.portrait);
        }
      }

      const headlineEl = document.querySelector('.hero-headline');
      if (headlineEl && Array.isArray(data.hero.headlineLines)) {
        const currentLines = Array.from(headlineEl.querySelectorAll('.line-rise')).map(el => ({
          text: el.textContent,
          accent: el.classList.contains('accent-word')
        }));
        const headlineChanged =
          currentLines.length !== data.hero.headlineLines.length ||
          data.hero.headlineLines.some((line, i) =>
            currentLines[i].text !== String(line.text ?? '') ||
            currentLines[i].accent !== Boolean(line.accent)
          );

        if (headlineChanged) {
          headlineEl.innerHTML = data.hero.headlineLines
            .map(line => `<span class="line-mask"><span class="line-rise${line.accent ? ' accent-word' : ''}">${escapeHtml(line.text)}</span></span>`)
            .join('');
        }
      }

      if (data.hero.bio) {
        const subEl = document.querySelector('.hero-sub');
        if (subEl) subEl.textContent = data.hero.bio;
      }

      if (data.hero.primaryCta) {
        const priBtn = document.querySelector('.hero-actions .btn-primary');
        if (priBtn) {
          if (data.hero.primaryCta.href) setLinkAttrs(priBtn, data.hero.primaryCta.href);
          const sp = priBtn.querySelector('span');
          if (sp && data.hero.primaryCta.label) sp.textContent = data.hero.primaryCta.label;
        }
      }

      if (data.hero.secondaryCta) {
        const secBtn = document.querySelector('.hero-actions .btn-secondary');
        if (secBtn) {
          if (data.hero.secondaryCta.href) setLinkAttrs(secBtn, data.hero.secondaryCta.href);
          const sp = secBtn.querySelector('span');
          if (sp && data.hero.secondaryCta.label) sp.textContent = data.hero.secondaryCta.label;
        }
      }

      if (data.hero.locationLine) {
        const footEl = document.querySelector('.hero-footnote');
        if (footEl) footEl.textContent = data.hero.locationLine;
      }
    }

    // 4. Projects section heading, filters, search, and grid
    if (data.projectsSection) {
      const pe = document.querySelector('.projects-section .section-eyebrow');
      if (pe && data.projectsSection.eyebrow) pe.textContent = data.projectsSection.eyebrow;
      const pt = document.querySelector('.projects-section .section-title');
      if (pt && data.projectsSection.title) pt.textContent = data.projectsSection.title;
      const ps = document.getElementById('projectSearch');
      if (ps && data.projectsSection.searchPlaceholder) ps.placeholder = data.projectsSection.searchPlaceholder;
    }

    if (Array.isArray(data.projects)) {
      const projects = data.projects;
      const grid = document.getElementById('projectsGrid');
      const filterWrap = document.getElementById('categoryFilters');
      const searchInput = document.getElementById('projectSearch');
      const clearBtn = document.getElementById('clearSearch');
      const searchMeta = document.getElementById('searchMeta');

      if (grid && searchInput && clearBtn && searchMeta) {
        let activeCategory = 'All';

        if (filterWrap) {
          const categories = ['All', ...new Set(projects.map(p => String(p.category || '').trim()).filter(Boolean))];
          const existingCats = Array.from(filterWrap.querySelectorAll('.filter-pill')).map(b => b.dataset.cat);
          const catsChanged =
            existingCats.length !== categories.length ||
            categories.some((c, idx) => existingCats[idx] !== c);

          if (catsChanged) {
            filterWrap.innerHTML = categories
              .map(cat => `<button class="filter-pill${cat === activeCategory ? ' active' : ''}" data-cat="${escapeHtml(cat)}" type="button">${escapeHtml(cat)}</button>`)
              .join('');
          }

          filterWrap.addEventListener('click', (e) => {
            const btn = e.target.closest('.filter-pill');
            if (!btn) return;
            filterWrap.querySelectorAll('.filter-pill').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeCategory = btn.dataset.cat || 'All';
            renderSyncedProjects();
          });
        }

        function renderSyncedProjects() {
          const q = searchInput.value.trim().toLowerCase();
          clearBtn.classList.toggle('show', q.length > 0);

          const filtered = projects.filter(p => {
            const catOk = activeCategory === 'All' || p.category === activeCategory;
            const qOk = !q || `${p.title} ${p.category} ${p.stack} ${p.summary} ${p.year}`.toLowerCase().includes(q);
            return catOk && qOk;
          });

          searchMeta.textContent = q
            ? `Showing ${filtered.length} of ${projects.length} matching "${searchInput.value.trim()}"`
            : `Showing ${filtered.length} project${filtered.length === 1 ? '' : 's'}`;

          grid.innerHTML = '';
          if (!filtered.length) {
            grid.innerHTML = '<div class="empty-state">No projects matched your search. Try keywords like <strong>React</strong>, <strong>Kotlin</strong>, <strong>FastAPI</strong>, or clear the filter.</div>';
            return;
          }

          filtered.forEach((p, idx) => {
            const displayId = p.id || String(idx + 1).padStart(2, '0');
            const card = document.createElement('article');
            card.className = 'spot-card';
            card.style.animationDelay = `${idx * 55}ms`;
            card.innerHTML = `
              <div class="spot-img">
                <img src="${escapeHtml(p.image || 'assets/projects/quickdrop.svg')}" alt="${escapeHtml(p.title)}" loading="lazy" />
                <span class="spot-badge">${escapeHtml(displayId)} · ${escapeHtml(p.category || 'Project')}</span>
              </div>
              <div class="spot-body">
                <div>
                  <h3>${escapeHtml(p.title)}</h3>
                  <p>${escapeHtml(p.summary)}</p>
                  <div class="spot-stack">${escapeHtml(p.stack)}</div>
                </div>
                <div class="spot-links">
                  ${p.liveUrl ? `<a class="live" href="${escapeHtml(p.liveUrl)}" target="_blank" rel="noopener noreferrer">Live ${CMS_ICONS.arrow}</a>` : ''}
                  ${p.repoUrl ? `<a href="${escapeHtml(p.repoUrl)}" target="_blank" rel="noopener noreferrer">${CMS_ICONS.github} GitHub</a>` : ''}
                </div>
              </div>
            `;
            card.addEventListener('mousemove', (e) => {
              const r = card.getBoundingClientRect();
              card.style.setProperty('--mx', `${e.clientX - r.left}px`);
              card.style.setProperty('--my', `${e.clientY - r.top}px`);
            });
            grid.appendChild(card);
          });
        }

        // Attach after script.js so data.json state stays authoritative on search/clear
        searchInput.addEventListener('input', renderSyncedProjects);
        clearBtn.addEventListener('click', () => {
          searchInput.value = '';
          renderSyncedProjects();
        });

        renderSyncedProjects();
      }
    }

    // 5. Contact section & social icon tiles
    if (data.contact) {
      const ce = document.querySelector('.contact-left .section-eyebrow');
      if (ce && data.contact.eyebrow) ce.textContent = data.contact.eyebrow;
      const ct = document.querySelector('.contact-title');
      if (ct && data.contact.title) ct.textContent = data.contact.title;
      const cd = document.querySelector('.contact-desc');
      if (cd && data.contact.description) cd.textContent = data.contact.description;

      const cf = document.getElementById('contactForm');
      if (cf) {
        if (data.contact.formspreeUrl) cf.action = data.contact.formspreeUrl;
        const submitSpan = cf.querySelector('button[type="submit"] span');
        if (submitSpan && data.contact.submitLabel) submitSpan.textContent = data.contact.submitLabel;
      }

      const socialGrid = document.querySelector('.social-icon-grid');
      if (socialGrid && Array.isArray(data.contact.socials)) {
        const existingSocials = Array.from(socialGrid.querySelectorAll('a.social-tile'));
        const socialsMatch =
          existingSocials.length === data.contact.socials.length &&
          existingSocials.every((a, i) => {
            const s = data.contact.socials[i];
            const lbl = a.querySelector('.s-label')?.textContent?.trim();
            return a.getAttribute('href') === s.url && lbl === String(s.label || '').trim();
          });

        if (!socialsMatch) {
          socialGrid.innerHTML = data.contact.socials.map(s => {
            const key = String(s.platform || '').toLowerCase();
            const svg = CMS_ICONS.socials[key] || CMS_ICONS.socials.link;
            const isMail = String(s.url || '').startsWith('mailto:');
            const targetAttr = isMail ? '' : ' target="_blank" rel="noopener noreferrer"';
            return `
              <a href="${escapeHtml(s.url)}"${targetAttr} class="social-tile magnetic" aria-label="${escapeHtml(s.label)}">
                <span class="s-icon">${svg}</span>
                <span class="s-label">${escapeHtml(s.label)}</span>
                <span class="s-arrow">↗</span>
              </a>
            `;
          }).join('');
          socialGrid.querySelectorAll('.magnetic').forEach(bindMagnetic);
        }
      }
    }

    // 6. Footer pills, jumping-letter wordmark, copyright & tagline
    if (data.footer) {
      const footerPills = document.querySelector('.footer-pills');
      if (footerPills && Array.isArray(data.footer.links)) {
        const existingPills = Array.from(footerPills.querySelectorAll('a.footer-pill'));
        const pillsMatch =
          existingPills.length === data.footer.links.length &&
          existingPills.every((a, i) =>
            a.getAttribute('href') === data.footer.links[i].url &&
            a.textContent.trim() === String(data.footer.links[i].label || '').trim()
          );

        if (!pillsMatch) {
          footerPills.innerHTML = data.footer.links.map(l => {
            const url = String(l.url || '#');
            const external = !url.startsWith('#') && !url.startsWith('mailto:');
            const targetAttr = external ? ' target="_blank" rel="noopener noreferrer"' : '';
            return `<a href="${escapeHtml(url)}"${targetAttr} class="footer-pill magnetic">${escapeHtml(l.label)}</a>`;
          }).join('');
          footerPills.querySelectorAll('.magnetic').forEach(bindMagnetic);
          footerPills.querySelectorAll('a[href^="#"]').forEach(bindHashScroll);
        }
      }

      const wordmark = document.getElementById('jumpWordmark');
      if (wordmark && data.footer.wordmarkName) {
        const currentWordmark = wordmark.getAttribute('aria-label') || wordmark.textContent.replace(/\u00a0/g, ' ');
        if (currentWordmark !== data.footer.wordmarkName) {
          wordmark.setAttribute('aria-label', data.footer.wordmarkName);
          wordmark.innerHTML = '';
          const popColors = ['#B8FF2C', '#FFE600', '#70F3FF', '#FF9CEE', '#B8FF2C', '#FFD166'];
          [...data.footer.wordmarkName].forEach((ch, idx) => {
            const span = document.createElement('span');
            if (ch === ' ') {
              span.className = 'jump-char is-space';
              span.innerHTML = '&nbsp;';
            } else {
              span.className = 'jump-char';
              span.textContent = ch;
              const rot = idx % 2 === 0 ? -7 : 7;
              span.style.setProperty('--rot', `${rot}deg`);
              span.style.setProperty('--pop', popColors[idx % popColors.length]);
              const triggerJump = () => {
                span.classList.add('is-jumping');
                clearTimeout(span._t);
                span._t = setTimeout(() => span.classList.remove('is-jumping'), 460);
              };
              span.addEventListener('mouseenter', triggerJump);
              span.addEventListener('touchstart', triggerJump, { passive: true });
            }
            wordmark.appendChild(span);
          });
        }
      }

      const bottomSpans = document.querySelectorAll('.footer-bottom-row span');
      if (bottomSpans[0] && data.footer.copyright) bottomSpans[0].textContent = data.footer.copyright;
      if (bottomSpans[1] && data.footer.tagline) bottomSpans[1].textContent = data.footer.tagline;
    }

    // 7. Generic [data-cms="dot.path"] custom field bindings
    document.querySelectorAll('[data-cms]').forEach(el => {
      const val = getByPath(data, el.dataset.cms);
      if (val !== undefined && val !== null) {
        if (el.tagName === 'IMG') el.src = val;
        else if (el.tagName === 'A') el.href = val;
        else el.textContent = val;
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', syncFromDataJson);
  } else {
    syncFromDataJson();
  }
})();

