// Fast Text website interactions: theme toggle, install tabs, copy button,
// mobile menu, swatch preview and scroll reveals. No dependencies.

(() => {
  const root = document.documentElement
  const storageKey = "ft-theme"

  // --- Theme toggle -----------------------------------------------------
  const saved = localStorage.getItem(storageKey)
  if (saved === "light" || saved === "dark") {
    root.dataset.theme = saved
  }
  document.getElementById("theme-toggle")?.addEventListener("click", () => {
    const next = root.dataset.theme === "light" ? "dark" : "light"
    root.dataset.theme = next
    localStorage.setItem(storageKey, next)
  })

  // --- Install tabs -----------------------------------------------------
  const commands = {
    unix: "curl -fsSL https://raw.githubusercontent.com/Fast-Text-editor/Fast-text-editor/main/install.sh | sh",
    windows: "irm https://raw.githubusercontent.com/Fast-Text-editor/Fast-text-editor/main/install.ps1 | iex",
    cargo: "cargo install fast-text-tui",
  }
  const command = document.getElementById("install-command")
  const tabs = document.querySelectorAll(".install-tabs button")
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((other) => other.setAttribute("aria-selected", String(other === tab)))
      const text = commands[tab.dataset.tab]
      if (command && text) command.textContent = text
    })
  })

  // --- Copy button ------------------------------------------------------
  const copy = document.getElementById("copy-button")
  copy?.addEventListener("click", async () => {
    const text = command?.textContent ?? ""
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      // Clipboard API needs a secure context; fall back to a selection.
      const range = document.createRange()
      range.selectNodeContents(command)
      const selection = window.getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
      document.execCommand("copy")
      selection.removeAllRanges()
    }
    copy.classList.add("copied")
    const label = copy.querySelector(".copy-label")
    if (label) label.textContent = "Copied"
    setTimeout(() => {
      copy.classList.remove("copied")
      if (label) label.textContent = "Copy"
    }, 1600)
  })

  // --- Mobile menu ------------------------------------------------------
  const menu = document.getElementById("menu-button")
  const nav = document.getElementById("nav")
  menu?.addEventListener("click", () => {
    const open = nav?.classList.toggle("open") ?? false
    menu.setAttribute("aria-expanded", String(open))
  })
  nav?.querySelectorAll("a").forEach((link) =>
    link.addEventListener("click", () => {
      nav.classList.remove("open")
      menu?.setAttribute("aria-expanded", "false")
    }),
  )

  // --- Theme swatches: adopt the palette's accent ------------------------
  const h = document.querySelector(".hero")
  document.querySelectorAll(".swatch").forEach((swatch) => {
    swatch.addEventListener("click", () => {
      const preview = swatch.querySelector(".swatch-preview")
      if (!preview || !h) return
      const style = getComputedStyle(preview)
      h.style.setProperty("--accent", style.getPropertyValue("--accent").trim())
      h.style.setProperty("--purple", style.getPropertyValue("--kw").trim())
      document.querySelectorAll(".swatch").forEach((other) => other.setAttribute("aria-pressed", String(other === swatch)))
    })
  })

  // --- Scroll reveals ---------------------------------------------------
  const targets = document.querySelectorAll(".section, .stats, .terminal-wrap")
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible")
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    )
    targets.forEach((target) => {
      target.classList.add("reveal")
      observer.observe(target)
    })
  }

  // --- Footer year ------------------------------------------------------
  const year = document.getElementById("year")
  if (year) year.textContent = String(new Date().getFullYear())
})()
