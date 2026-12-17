// Bitferry site enhancements. Each of them is optional: every page stays
// usable when JavaScript is off or when a request fails.
//
//   donations   popups with a QR code and a copyable address behind every
//               [data-donate] link, fed by javascripts/donations.js
//   release     latest release details in the landing page release strip
//   screenshot  full-size view of the landing page screenshot
//
// The theme replaces page content without reloading the document (instant
// navigation), so page related setup runs on every `document$` emission and
// clicks are handled by delegation on the document itself.

(() => {
  "use strict";

  const REPO = "bitferry-dev/bitferry";
  const RELEASES = `https://github.com/${REPO}/releases/latest`;
  const RELEASE_CACHE = "bitferry.release";
  const RELEASE_TTL = 10 * 60 * 1000;

  // Browsers without the <dialog> element get the address the plain way
  const dialogs = () =>
    typeof HTMLDialogElement !== "undefined" &&
    typeof HTMLDialogElement.prototype.showModal === "function";

  // Only absolute https URLs are ever taken from a response
  const safeUrl = (url) =>
    typeof url === "string" && url.startsWith("https://") ? url : "";

  const element = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  // ---------------------------------------------------------------- icons

  // Stroke icons from Lucide (ISC license), inlined to spare a request
  const ICONS = {
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    external:
      '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  };

  const icon = (name) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" ` +
    `stroke="currentColor" stroke-width="2" stroke-linecap="round" ` +
    `stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;

  // ------------------------------------------------------------ donations

  // An entry is usable when it carries an address or an http(s) link
  const donationMethods = () =>
    (window.BITFERRY_DONATIONS || []).flatMap((method) => {
      const address =
        typeof method?.address === "string" ? method.address.trim() : "";
      const url =
        typeof method?.url === "string" && /^https?:\/\//.test(method.url)
          ? method.url
          : "";
      return method?.id && (address || url) ? [{ ...method, address, url }] : [];
    });

  // One QR code as a single SVG path, so it stays crisp at any size
  function qrSvg(text) {
    if (typeof window.qrcode !== "function") return "";
    const qr = window.qrcode(0, "M");
    qr.addData(text);
    qr.make();
    const count = qr.getModuleCount();
    let path = "";
    for (let row = 0; row < count; row += 1) {
      for (let col = 0; col < count; col += 1) {
        if (qr.isDark(row, col)) path += `M${col} ${row}h1v1h-1z`;
      }
    }
    const quiet = 4; // the quiet zone is a part of the specification
    const size = count + quiet * 2;
    return (
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-quiet} ${-quiet} ${size} ${size}" ` +
      `shape-rendering="crispEdges" role="img" aria-label="QR code">` +
      `<path fill="#000" d="${path}"/></svg>`
    );
  }

  let dialog = null;

  function donationDialog() {
    if (dialog) return dialog;
    dialog = element("dialog", "bf-donate");
    dialog.setAttribute("aria-labelledby", "bf-donate-title");
    dialog.innerHTML = `
      <form method="dialog">
        <button type="submit" class="bf-donate__close" aria-label="Close">${icon("x")}</button>
      </form>
      <div class="bf-donate__panel">
        <div class="bf-donate__tabs" role="tablist" aria-label="Donation method"></div>
        <div class="bf-donate__body" id="bf-donate-body" role="tabpanel" tabindex="0"></div>
        <textarea class="bf-donate__fallback" tabindex="-1" readonly aria-hidden="true"></textarea>
        <p class="bf-visually-hidden" aria-live="polite"></p>
      </div>`;

    // A click on the dimmed page around the popup closes it
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("click", (event) => {
      const tab = event.target.closest(".bf-donate__tab");
      if (tab) showMethod(tab.dataset.method);
      const copy = event.target.closest("[data-bf-copy]");
      if (copy) copyAddress(copy);
    });
    dialog.addEventListener("keydown", (event) => {
      const tab = event.target.closest(".bf-donate__tab");
      if (!tab || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
      event.preventDefault();
      const tabs = [...dialog.querySelectorAll(".bf-donate__tab")];
      const step = event.key === "ArrowRight" ? 1 : -1;
      const next = tabs[(tabs.indexOf(tab) + step + tabs.length) % tabs.length];
      showMethod(next.dataset.method);
      next.focus();
    });
    document.body.appendChild(dialog);
    return dialog;
  }

  function showMethod(id) {
    const methods = donationMethods();
    const index = Math.max(
      0,
      methods.findIndex((method) => method.id === id),
    );
    const method = methods[index];
    if (!method) return;
    const body = dialog.querySelector(".bf-donate__body");

    for (const tab of dialog.querySelectorAll(".bf-donate__tab")) {
      const selected = tab.dataset.method === method.id;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      if (selected) body.setAttribute("aria-labelledby", tab.id);
    }

    const title = element("h2", "bf-donate__title", method.title);
    title.id = "bf-donate-title";
    body.replaceChildren(title);
    if (method.network) {
      title.append(element("span", "bf-donate__network", method.network));
    }
    if (method.note) {
      body.append(element("p", "bf-donate__note", method.note));
    }

    const svg = qrSvg(method.address || method.url);
    const code = element("div", "bf-donate__qr");
    if (svg) {
      code.innerHTML = svg;
    } else {
      code.classList.add("bf-donate__qr--missing");
      code.textContent = "QR code is unavailable";
    }
    body.append(code);

    // An address is copied, a link is followed
    const action = element(method.address ? "button" : "a", "bf-donate__action");
    if (method.address) {
      action.type = "button";
      action.dataset.bfCopy = method.address;
      setActionLabel(action, "copy", "Copy address");
      body.append(
        element("p", "bf-donate__hint", "Scan the code, or copy the address"),
        element("code", "bf-donate__address", method.address),
        action,
      );
    } else {
      action.href = method.url;
      action.target = "_blank";
      action.rel = "noopener";
      setActionLabel(action, "external", `Open ${method.title}`);
      body.append(
        element("p", "bf-donate__hint", "Scan the code, or open the page"),
        action,
      );
    }
  }

  function setActionLabel(action, iconName, text) {
    action.replaceChildren();
    const glyph = element("span");
    glyph.innerHTML = icon(iconName);
    action.append(glyph, document.createTextNode(text));
  }

  function openDonation(id) {
    const methods = donationMethods();
    if (!methods.length) return; // let the link lead to the Support page

    if (!dialogs()) {
      const method =
        methods.find((item) => item.id === id || !id) || methods[0];
      window.prompt(
        `${method.title}${method.network ? ` (${method.network})` : ""}`,
        method.address || method.url,
      );
      return;
    }

    const popup = donationDialog();
    const tabs = popup.querySelector(".bf-donate__tabs");
    // A single method needs no switcher
    if (methods.length > 1) {
      tabs.replaceChildren(
        ...methods.map((method, index) => {
          const tab = element("button", "bf-donate__tab");
          tab.type = "button";
          tab.id = `bf-donate-tab-${index}`;
          tab.dataset.method = method.id;
          tab.setAttribute("role", "tab");
          tab.setAttribute("aria-controls", "bf-donate-body");
          tab.append(element("span", undefined, method.title));
          if (method.network) {
            tab.append(element("small", undefined, method.network));
          }
          return tab;
        }),
      );
    }
    showMethod(id);
    if (!popup.open) popup.showModal();
  }

  async function copyAddress(button) {
    const copied = await copyText(button.dataset.bfCopy);
    const fallback = "Copy failed, the address is selected";
    button.focus();
    if (!copied) selectAddress();
    setActionLabel(button, copied ? "check" : "copy", copied ? "Copied!" : fallback);
    dialog.querySelector("[aria-live]").textContent = copied
      ? "Address copied to the clipboard"
      : fallback;
    window.setTimeout(() => {
      setActionLabel(button, "copy", "Copy address");
    }, 2500);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Not a secure context or no permission: try the selection based way
    }
    const field = dialog.querySelector(".bf-donate__fallback");
    field.value = text;
    field.focus();
    field.select();
    try {
      return document.execCommand("copy");
    } catch {
      return false;
    }
  }

  // Manual copying is the last resort, so select the whole address at once
  function selectAddress() {
    const address = dialog.querySelector(".bf-donate__address");
    const selection = window.getSelection();
    if (!address || !selection) return;
    const range = document.createRange();
    range.selectNodeContents(address);
    selection.removeAllRanges();
    selection.addRange(range);
  }

  // Lists a button per method inside the [data-donate-triggers] containers
  function renderDonationTriggers() {
    const methods = donationMethods();
    for (const container of document.querySelectorAll("[data-donate-triggers]")) {
      const buttons = methods.map((method) => {
        const button = element("button", "md-button");
        button.type = "button";
        button.dataset.donate = method.id;
        button.textContent = method.network
          ? `${method.title} (${method.network})`
          : method.title;
        return button;
      });
      container.replaceChildren(
        ...(buttons.length
          ? buttons
          : [element("p", undefined, "Donation options will be announced later.")]),
      );
    }
  }

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-donate]");
    if (!trigger || !donationMethods().length) return;
    event.preventDefault();
    openDonation(trigger.dataset.donate);
  });

  // -------------------------------------------------------------- release

  // The package matching the visitor's platform, by the asset file name
  function detectTarget() {
    const agent = navigator.userAgent || "";
    const arch = /arm64|aarch64/i.test(agent) ? "arm64" : "x64";
    if (/Windows/i.test(agent)) {
      return { key: "-windows-x64.", label: "Windows" };
    }
    if (/Macintosh|Mac OS X/i.test(agent)) {
      return { key: "-macos-arm64.", label: "macOS (Apple Silicon)" };
    }
    if (/Linux/i.test(agent)) {
      return { key: `-linux-${arch}.`, label: `Linux (${arch})` };
    }
    return null;
  }

  // The API allows 60 anonymous requests per hour, so the answer is kept
  // for the duration of the browser session
  function readRelease() {
    try {
      const cached = JSON.parse(sessionStorage.getItem(RELEASE_CACHE));
      if (cached && Date.now() - cached.time < RELEASE_TTL) return cached.data;
    } catch {
      // No storage available
    }
    return null;
  }

  async function latestRelease() {
    const cached = readRelease();
    if (cached) return cached;
    const response = await fetch(
      `https://api.github.com/repos/${REPO}/releases/latest`,
      { headers: { Accept: "application/vnd.github+json" } },
    );
    if (!response.ok) return null;
    const data = await response.json();
    if (data && data.tag_name) {
      try {
        sessionStorage.setItem(
          RELEASE_CACHE,
          JSON.stringify({ time: Date.now(), data }),
        );
      } catch {
        // No storage available
      }
    }
    return data;
  }

  async function updateRelease() {
    const badge = document.querySelector("[data-release-tag]");
    if (!badge || typeof fetch !== "function") return;
    const data = await latestRelease();
    // The visitor may have left the page while the request was in flight
    if (!data || !badge.isConnected) return;

    const meta = document.querySelector("[data-release-meta]");
    const notes = document.querySelector("[data-release-notes]");
    const download = document.querySelector("[data-release-download]");
    const date = new Date(data.published_at);

    badge.textContent = data.tag_name;
    meta.textContent = Number.isNaN(date.getTime())
      ? "Latest release"
      : `Released ${date.toLocaleDateString(undefined, {
          year: "numeric",
          month: "short",
          day: "numeric",
        })}`;

    const page = safeUrl(data.html_url);
    if (page) {
      badge.href = page;
      notes.href = page;
      notes.textContent = "Release notes";
    }

    const target = detectTarget();
    const asset =
      target &&
      (Array.isArray(data.assets) ? data.assets : []).find(
        (item) =>
          typeof item.name === "string" &&
          item.name.includes(target.key) &&
          safeUrl(item.browser_download_url),
      );
    if (asset) {
      download.href = asset.browser_download_url;
      download.textContent = `Download for ${target.label}`;
      download.title = asset.name;
      download.hidden = false;
    }
  }

  // --------------------------------------------------- screenshot & video

  let viewer = null;

  function mediaViewer() {
    if (viewer) return viewer;
    viewer = element("dialog", "bf-viewer");
    viewer.addEventListener("click", (event) => {
      if (event.target === viewer || !viewer.classList.contains("bf-viewer--video")) {
        viewer.close();
      }
    });
    viewer.addEventListener("close", () => {
      const video = viewer.querySelector("video");
      if (video) {
        video.pause();
        video.removeAttribute("src");
        video.load();
      }
      viewer.replaceChildren();
    });
    document.body.appendChild(viewer);
    return viewer;
  }

  document.addEventListener("click", (event) => {
    const zoom = event.target.closest(".bf-shot__zoom");
    const play = event.target.closest(".bf-video__play");
    const trigger = zoom || play;
    // Without the <dialog> element the media simply opens on its own
    if (!trigger || !dialogs()) return;
    event.preventDefault();
    const popup = mediaViewer();
    if (zoom) {
      popup.classList.remove("bf-viewer--video");
      const image = new Image();
      image.src = zoom.href;
      image.alt = zoom.querySelector("img")?.alt || zoom.dataset.alt || "";
      popup.replaceChildren(image);
    } else {
      popup.classList.add("bf-viewer--video");
      const video = element("video");
      video.src = play.href;
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      video.preload = "metadata";
      if (play.dataset.title) video.setAttribute("aria-label", play.dataset.title);
      const close = element("button", "bf-viewer__close");
      close.type = "button";
      close.setAttribute("aria-label", "Close");
      close.innerHTML = icon("x");
      close.addEventListener("click", () => popup.close());
      popup.replaceChildren(close, video);
    }
    popup.showModal();
  });

  // ---------------------------------------------------------------- setup

  const setup = () => {
    if (dialog?.open) dialog.close();
    if (viewer?.open) viewer.close();
    renderDonationTriggers();
    updateRelease();
  };

  // `document$` is published by the theme and repeats after every navigation
  if (window.document$) window.document$.subscribe(setup);
})();
