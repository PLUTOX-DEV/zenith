import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { ArrowUpRight, Crown, Menu, Radio, Shield, SlidersHorizontal, X } from "lucide-react";
import banner from "@/assets/zenith/banner.jpg";
import pfp from "@/assets/zenith/pfp.jpg";

const NAME = "ZENITH";

const TICKER = [
  "Moderator",
  "Manager",
  "Ambassador",
  "Memecoins",
  "Utilities",
  "From zero",
  "To trending",
  "Perpeye",
  "X",
  "Telegram",
  "Discord",
];

const CRAFT = [
  {
    k: "Signal",
    v: "Lore, the first line, and the sentence people repeat without being asked.",
  },
  {
    k: "Distribution",
    v: "X, Telegram, Discord. Heat in that order — measured by who actually shows up.",
  },
  {
    k: "Stewardship",
    v: "Moderators, managers, and ambassadors who are still in the chat after day three.",
  },
  {
    k: "Momentum",
    v: "From a silent zero to a timeline that moves. Then show up again tomorrow.",
  },
];

const OFFICES = [
  {
    n: "01",
    title: "Moderator",
    icon: Shield,
    copy: "The room stays sharp. Noise gets cut. The people who belong can actually hear the plot.",
  },
  {
    n: "02",
    title: "Manager",
    icon: SlidersHorizontal,
    copy: "Launches do not run on vibes. Cadence, roles, and a hand on the wheel when the timeline spikes.",
  },
  {
    n: "03",
    title: "Ambassador",
    icon: Radio,
    copy: "The story has to travel. Carry a project into rooms it has not entered — and stay after the first post.",
  },
];

const DISPATCHES = [
  {
    date: "02 Dec 2026",
    iso: "2026-12-02",
    quote: "Funny how I sealed a partnership today with my new account. We are so back.",
    note: "The handle was hours old. The partnership was already sealed.",
  },
  {
    date: "03 Dec 2026",
    iso: "2026-12-03",
    quote: "Checking out the lore I knew this was obviously something no one wants to miss.",
    note: "Perpeye — a prop firm for affiliates and traders, still pre-launch.",
  },
  {
    date: "04 Dec 2026",
    iso: "2026-12-04",
    quote: "Yesterday, I brought PERPEYE to the light of X and a good number of people showed interest.",
    note: "Telegram, Discord, and X. The rooms started moving.",
  },
  {
    date: "06 Dec 2026",
    iso: "2026-12-06",
    quote: "It’s another Sunday to show up.",
    note: "The work is not a single spike. It is showing up again.",
  },
];

const NAV = [
  { href: "#work", label: "Work" },
  { href: "#perpeye", label: "Perpeye" },
  { href: "#signal", label: "Signal" },
  { href: "#contact", label: "Contact" },
];

function magnet(event: ReactPointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse") return;
  const el = event.currentTarget;
  const box = el.getBoundingClientRect();
  const x = event.clientX - (box.left + box.width / 2);
  const y = event.clientY - (box.top + box.height / 2);
  el.style.setProperty("--mx", `${x * 0.2}px`);
  el.style.setProperty("--my", `${y * 0.28}px`);
}

function magnetLeave(event: ReactPointerEvent<HTMLElement>) {
  event.currentTarget.style.setProperty("--mx", "0px");
  event.currentTarget.style.setProperty("--my", "0px");
}

function GoldField() {
  return (
    <div className="gold-field" aria-hidden="true">
      {Array.from({ length: 16 }, (_, i) => (
        <i key={i} style={{ ["--i" as string]: i }} />
      ))}
    </div>
  );
}

function StagePointer() {
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ring.current;
    if (!el) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    const root = document.documentElement;
    root.classList.add("fine");
    let x = window.innerWidth * 0.72;
    let y = window.innerHeight * 0.38;
    let cx = x;
    let cy = y;
    let hot = false;
    let frame = 0;

    const onMove = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      const target = event.target;
      hot = target instanceof Element && !!target.closest("a, button");
      el.classList.remove("is-gone");
    };

    const onOut = (event: PointerEvent) => {
      if (!event.relatedTarget) el.classList.add("is-gone");
    };

    const tick = () => {
      cx += (x - cx) * 0.18;
      cy += (y - cy) * 0.18;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
      el.classList.toggle("is-hot", hot);
      root.style.setProperty("--sx", `${cx}px`);
      root.style.setProperty("--sy", `${cy}px`);
      frame = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerout", onOut);
    frame = requestAnimationFrame(tick);

    return () => {
      root.classList.remove("fine");
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerout", onOut);
    };
  }, []);

  return (
    <>
      <div className="spot" aria-hidden="true" />
      <div ref={ring} className="cursor-ring" aria-hidden="true" />
    </>
  );
}

function Intro() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.documentElement.classList.add("no-intro");
      return;
    }
    if (sessionStorage.getItem("zenith-seen")) {
      document.documentElement.classList.add("no-intro");
      return;
    }
    const timer = window.setTimeout(() => {
      sessionStorage.setItem("zenith-seen", "1");
    }, 2700);
    return () => window.clearTimeout(timer);
  }, []);

  function skip() {
    document.documentElement.classList.add("no-intro");
    sessionStorage.setItem("zenith-seen", "1");
  }

  return (
    <div className="intro">
      <div className="intro-embers" aria-hidden="true">
        {Array.from({ length: 15 }, (_, i) => (
          <i key={i} style={{ ["--i" as string]: i }} />
        ))}
      </div>
      <div className="intro-core">
        <div className="intro-mark">
          <span className="intro-orbit" aria-hidden="true" />
          <Crown strokeWidth={1.4} aria-hidden="true" />
        </div>
        <p className="intro-word" aria-hidden="true">
          {NAME.split("").map((letter) => (
            <span className="letter" key={letter}>
              <span className="foil">{letter}</span>
            </span>
          ))}
        </p>
        <p className="intro-roles">Moderator · Manager · Ambassador</p>
      </div>
      <button type="button" className="btn btn-ghost intro-skip" onClick={skip}>
        Skip
      </button>
    </div>
  );
}

function Ticker() {
  const row = (suffix: string) => (
    <ul className="ticker-row" key={suffix}>
      {TICKER.map((item) => (
        <li key={`${suffix}-${item}`}>
          <span>{item}</span>
          <i className="tick-dot" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {row("a")}
        {row("b")}
      </div>
    </div>
  );
}

export function Portfolio() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [copied, setCopied] = useState(false);
  const progress = useRef<HTMLDivElement>(null);
  const hero = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      progress.current?.style.setProperty("--p", String(p));
      setScrolled(window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const nodes = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function onHeroMove(event: ReactPointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse") return;
    const el = hero.current;
    if (!el) return;
    const box = el.getBoundingClientRect();
    const px = (event.clientX - box.left) / box.width - 0.5;
    const py = (event.clientY - box.top) / box.height - 0.5;
    el.style.setProperty("--px", `${px * -16}px`);
    el.style.setProperty("--py", `${py * -10}px`);
  }

  async function copyHandle() {
    try {
      await navigator.clipboard.writeText("@therealzenithofweb03");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  function closeMenu() {
    setOpen(false);
  }

  return (
    <div className="site">
      <noscript>
        <style>{".reveal{opacity:1;transform:none}"}</style>
      </noscript>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <GoldField />
      <StagePointer />
      <div className="progress" ref={progress} aria-hidden="true" />
      <Intro />

      <header className={`nav${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
        <a className="brand" href="#top" onClick={closeMenu}>
          <img className="brand-seal" src={pfp} alt="" width={400} height={400} />
          <span>ZENITH</span>
        </a>
        <ul className="nav-links">
          {NAV.map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="nav-burger"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </header>

      <div className={`menu${open ? " is-open" : ""}`}>
        {NAV.map((item) => (
          <a key={item.href} href={item.href} onClick={closeMenu}>
            {item.label}
          </a>
        ))}
      </div>

      <main id="content">
        <section
          className="hero"
          id="top"
          ref={hero}
          onPointerMove={onHeroMove}
          onPointerLeave={() => {
            hero.current?.style.setProperty("--px", "0px");
            hero.current?.style.setProperty("--py", "0px");
          }}
        >
          <div className="hero-copy">
            <p className="eyebrow">Growth engineer</p>
            <h1 className="wordmark">
              {NAME.split("").map((letter) => (
                <span className="letter" key={letter}>
                  <span className="foil">{letter}</span>
                </span>
              ))}
            </h1>
            <p className="roles">Moderator · Manager · Ambassador</p>
            <p className="lede">
              I engineer growth for memecoins and utilities. From a quiet room to a timeline that will not sit still.
            </p>
            <div className="cta-row">
              <a
                className="btn btn-solid"
                href="https://t.me/therealzenithofweb03"
                target="_blank"
                rel="noreferrer"
                onPointerMove={magnet}
                onPointerLeave={magnetLeave}
              >
                Telegram
                <ArrowUpRight aria-hidden="true" />
              </a>
              <a
                className="btn btn-ghost"
                href="https://x.com/zenithweb03"
                target="_blank"
                rel="noreferrer"
                onPointerMove={magnet}
                onPointerLeave={magnetLeave}
              >
                @zenithweb03
              </a>
            </div>
          </div>

          <div className="hero-figure">
            <div className="hero-parallax">
              <div className="hero-float">
                <img
                  className="hero-photo"
                  src={banner}
                  alt="Zenith seated on a black throne in a black suit, gold crown lit, eyes glowing gold."
                  width={1500}
                  height={500}
                />
              </div>
            </div>
            <div className="hero-fade" aria-hidden="true" />
          </div>
        </section>

        <Ticker />

        <section className="section" id="work">
          <div className="split">
            <div>
              <p className="eyebrow reveal">The post</p>
              <h2 className="reveal" style={{ "--d": "80ms" } as React.CSSProperties}>
                From zero to a room that answers.
              </h2>
              <div className="rule" />
              <p className="prose reveal" style={{ "--d": "160ms" } as React.CSSProperties}>
                The work is simple to say and hard to hold: take a chat that is quiet and make it impossible to ignore.
                Memecoins. Utilities. The stretch between a silent mention and a timeline that trends.
              </p>
              <p className="prose reveal" style={{ "--d": "220ms" } as React.CSSProperties}>
                On 2 December 2026 the account was new and a partnership was already sealed. The next morning was
                Perpeye — lore first, then the rooms. Moderator, manager, ambassador. Three ways of staying after the
                announcement post dies.
              </p>
            </div>
            <div className="craft-grid">
              {CRAFT.map((item, index) => (
                <article
                  className="craft-item reveal"
                  key={item.k}
                  style={{ "--d": `${index * 90}ms` } as React.CSSProperties}
                >
                  <h3 className="craft-k">{item.k}</h3>
                  <p>{item.v}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="office-grid">
            {OFFICES.map((office, index) => {
              const Icon = office.icon;
              return (
                <div
                  className="reveal"
                  key={office.n}
                  style={{ "--d": `${index * 100}ms` } as React.CSSProperties}
                >
                  <article
                    className="office"
                    onPointerMove={(event) => {
                      if (event.pointerType !== "mouse") return;
                      const el = event.currentTarget;
                      const box = el.getBoundingClientRect();
                      const px = (event.clientX - box.left) / box.width;
                      const py = (event.clientY - box.top) / box.height;
                      el.style.setProperty("--rx", `${(0.5 - py) * 8}deg`);
                      el.style.setProperty("--ry", `${(px - 0.5) * 10}deg`);
                      el.style.setProperty("--mx", `${px * 100}%`);
                      el.style.setProperty("--my", `${py * 100}%`);
                      el.classList.add("is-hot");
                    }}
                    onPointerLeave={(event) => {
                      const el = event.currentTarget;
                      el.classList.remove("is-hot");
                      el.style.setProperty("--rx", "0deg");
                      el.style.setProperty("--ry", "0deg");
                    }}
                  >
                    <div className="office-top">
                      <p className="office-n">{office.n}</p>
                      <Icon className="office-icon" strokeWidth={1.5} aria-hidden="true" />
                    </div>
                    <h3>{office.title}</h3>
                    <p>{office.copy}</p>
                  </article>
                </div>
              );
            })}
          </div>
        </section>

        <section className="section ink perpeye" id="perpeye">
          <p className="watermark" aria-hidden="true">
            ZENITH
          </p>
          <div className="perpeye-inner">
            <div>
              <p className="eyebrow reveal">Now building</p>
              <h2 className="reveal" style={{ "--d": "70ms" } as React.CSSProperties}>
                Perpeye, before the doors open.
              </h2>
              <div className="rule" />
              <p className="prose reveal" style={{ "--d": "150ms" } as React.CSSProperties}>
                A prop firm for affiliates and traders, still pre-launch. I read the lore and took the work. Then I put
                the project on X, in Telegram, and in Discord — and stayed to push it further.
              </p>
              <div className="link-row reveal" style={{ "--d": "200ms" } as React.CSSProperties}>
                <a
                  className="btn btn-solid"
                  href="https://x.com/perpeye_xyz"
                  target="_blank"
                  rel="noreferrer"
                  onPointerMove={magnet}
                  onPointerLeave={magnetLeave}
                >
                  @perpeye_xyz
                  <ArrowUpRight aria-hidden="true" />
                </a>
                <a
                  className="btn btn-ghost"
                  href="https://t.me/+f9ycSCJyVLExNTNk"
                  target="_blank"
                  rel="noreferrer"
                  onPointerMove={magnet}
                  onPointerLeave={magnetLeave}
                >
                  Telegram
                </a>
                <a
                  className="btn btn-ghost"
                  href="https://discord.gg/Y4Z2rZERV"
                  target="_blank"
                  rel="noreferrer"
                  onPointerMove={magnet}
                  onPointerLeave={magnetLeave}
                >
                  Discord
                </a>
              </div>
            </div>
            <div className="reveal" style={{ "--d": "180ms" } as React.CSSProperties}>
              <p className="eyebrow">With</p>
              <p className="handle">@perpeye_xyz</p>
              <p className="prose">
                Growth for the project, not a spectator seat. From the first reach-out to the rooms filling with people
                who had not heard the name the day before.
              </p>
            </div>
          </div>
        </section>

        <section className="section" id="signal">
          <p className="eyebrow reveal">Signal</p>
          <h2 className="reveal" style={{ "--d": "60ms" } as React.CSSProperties}>
            Dispatches from the timeline.
          </h2>
          <ol className="timeline">
            {DISPATCHES.map((item, index) => (
              <li
                className="reveal"
                key={item.iso}
                style={{ "--d": `${index * 70}ms` } as React.CSSProperties}
              >
                <time dateTime={item.iso}>{item.date}</time>
                <blockquote>
                  <q>{item.quote}</q>
                  <p className="note">{item.note}</p>
                </blockquote>
              </li>
            ))}
          </ol>
        </section>

        <section className="section ink" id="contact">
          <div className="contact-grid">
            <div>
              <p className="eyebrow reveal">The door</p>
              <h2 className="reveal" style={{ "--d": "70ms" } as React.CSSProperties}>
                If the room is quiet, write.
              </h2>
              <p className="handle reveal" style={{ "--d": "120ms" } as React.CSSProperties}>
                @therealzenithofweb03
              </p>
              <p className="prose reveal" style={{ "--d": "160ms" } as React.CSSProperties}>
                Telegram first. X if you would rather talk in public. Launches, communities, ambassador work — memecoins
                and utilities that actually intend to trend.
              </p>
              <div className="cta-row reveal" style={{ "--d": "200ms" } as React.CSSProperties}>
                <a
                  className="btn btn-solid"
                  href="https://t.me/therealzenithofweb03"
                  target="_blank"
                  rel="noreferrer"
                  onPointerMove={magnet}
                  onPointerLeave={magnetLeave}
                >
                  Open Telegram
                  <ArrowUpRight aria-hidden="true" />
                </a>
                <a
                  className="btn btn-ghost"
                  href="https://x.com/zenithweb03"
                  target="_blank"
                  rel="noreferrer"
                  onPointerMove={magnet}
                  onPointerLeave={magnetLeave}
                >
                  Follow on X
                </a>
                <button type="button" className="btn btn-ghost" onClick={copyHandle}>
                  {copied ? "Copied" : "Copy handle"}
                </button>
              </div>
              <p className="sr-only" aria-live="polite">
                {copied ? "Telegram handle copied" : ""}
              </p>
            </div>
            <div className="medallion reveal" style={{ "--d": "100ms" } as React.CSSProperties}>
              <span className="seal-ring" aria-hidden="true" />
              <img src={pfp} alt="Portrait of Zenith, crowned, gold eyes." width={400} height={400} />
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <span>Zenith · Moderator · Manager · Ambassador</span>
        <span>X @zenithweb03</span>
      </footer>
    </div>
  );
}
