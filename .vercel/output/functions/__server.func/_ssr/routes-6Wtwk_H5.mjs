import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Radio, c as ArrowUpRight, i as Shield, o as Menu, r as SlidersHorizontal, s as Crown, t as X } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-6Wtwk_H5.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var banner_default = "/assets/banner-DxEJ7B0w.jpg";
var pfp_default = "/assets/pfp-DNSXmbIS.jpg";
var NAME = "ZENITH";
var TICKER = [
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
	"Discord"
];
var CRAFT = [
	{
		k: "Signal",
		v: "Lore, the first line, and the sentence people repeat without being asked."
	},
	{
		k: "Distribution",
		v: "X, Telegram, Discord. Heat in that order — measured by who actually shows up."
	},
	{
		k: "Stewardship",
		v: "Moderators, managers, and ambassadors who are still in the chat after day three."
	},
	{
		k: "Momentum",
		v: "From a silent zero to a timeline that moves. Then show up again tomorrow."
	}
];
var OFFICES = [
	{
		n: "01",
		title: "Moderator",
		icon: Shield,
		copy: "The room stays sharp. Noise gets cut. The people who belong can actually hear the plot."
	},
	{
		n: "02",
		title: "Manager",
		icon: SlidersHorizontal,
		copy: "Launches do not run on vibes. Cadence, roles, and a hand on the wheel when the timeline spikes."
	},
	{
		n: "03",
		title: "Ambassador",
		icon: Radio,
		copy: "The story has to travel. Carry a project into rooms it has not entered — and stay after the first post."
	}
];
var DISPATCHES = [
	{
		date: "02 Dec 2026",
		iso: "2026-12-02",
		quote: "Funny how I sealed a partnership today with my new account. We are so back.",
		note: "The handle was hours old. The partnership was already sealed."
	},
	{
		date: "03 Dec 2026",
		iso: "2026-12-03",
		quote: "Checking out the lore I knew this was obviously something no one wants to miss.",
		note: "Perpeye — a prop firm for affiliates and traders, still pre-launch."
	},
	{
		date: "04 Dec 2026",
		iso: "2026-12-04",
		quote: "Yesterday, I brought PERPEYE to the light of X and a good number of people showed interest.",
		note: "Telegram, Discord, and X. The rooms started moving."
	},
	{
		date: "06 Dec 2026",
		iso: "2026-12-06",
		quote: "It’s another Sunday to show up.",
		note: "The work is not a single spike. It is showing up again."
	}
];
var NAV = [
	{
		href: "#work",
		label: "Work"
	},
	{
		href: "#perpeye",
		label: "Perpeye"
	},
	{
		href: "#signal",
		label: "Signal"
	},
	{
		href: "#contact",
		label: "Contact"
	}
];
function magnet(event) {
	if (event.pointerType !== "mouse") return;
	const el = event.currentTarget;
	const box = el.getBoundingClientRect();
	const x = event.clientX - (box.left + box.width / 2);
	const y = event.clientY - (box.top + box.height / 2);
	el.style.setProperty("--mx", `${x * .2}px`);
	el.style.setProperty("--my", `${y * .28}px`);
}
function magnetLeave(event) {
	event.currentTarget.style.setProperty("--mx", "0px");
	event.currentTarget.style.setProperty("--my", "0px");
}
function GoldField() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "gold-field",
		"aria-hidden": "true",
		children: Array.from({ length: 16 }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { style: { ["--i"]: i } }, i))
	});
}
function StagePointer() {
	const ring = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const el = ring.current;
		if (!el) return;
		const fine = window.matchMedia("(pointer: fine)").matches;
		const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		if (!fine || reduce) return;
		const root = document.documentElement;
		root.classList.add("fine");
		let x = window.innerWidth * .72;
		let y = window.innerHeight * .38;
		let cx = x;
		let cy = y;
		let hot = false;
		let frame = 0;
		const onMove = (event) => {
			x = event.clientX;
			y = event.clientY;
			const target = event.target;
			hot = target instanceof Element && !!target.closest("a, button");
			el.classList.remove("is-gone");
		};
		const onOut = (event) => {
			if (!event.relatedTarget) el.classList.add("is-gone");
		};
		const tick = () => {
			cx += (x - cx) * .18;
			cy += (y - cy) * .18;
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "spot",
		"aria-hidden": "true"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref: ring,
		className: "cursor-ring",
		"aria-hidden": "true"
	})] });
}
function Intro() {
	(0, import_react.useEffect)(() => {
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "intro",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "intro-embers",
				"aria-hidden": "true",
				children: Array.from({ length: 15 }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { style: { ["--i"]: i } }, i))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "intro-core",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "intro-mark",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "intro-orbit",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, {
							strokeWidth: 1.4,
							"aria-hidden": "true"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "intro-word",
						"aria-hidden": "true",
						children: NAME.split("").map((letter) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "letter",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "foil",
								children: letter
							})
						}, letter))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "intro-roles",
						children: "Moderator · Manager · Ambassador"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "btn btn-ghost intro-skip",
				onClick: skip,
				children: "Skip"
			})
		]
	});
}
function Ticker() {
	const row = (suffix) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "ticker-row",
		children: TICKER.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {
			className: "tick-dot",
			"aria-hidden": "true"
		})] }, `${suffix}-${item}`))
	}, suffix);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "marquee",
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "marquee-track",
			children: [row("a"), row("b")]
		})
	});
}
function Portfolio() {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [scrolled, setScrolled] = (0, import_react.useState)(false);
	const [copied, setCopied] = (0, import_react.useState)(false);
	const progress = (0, import_react.useRef)(null);
	const hero = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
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
	(0, import_react.useEffect)(() => {
		const nodes = document.querySelectorAll(".reveal");
		const observer = new IntersectionObserver((entries) => {
			for (const entry of entries) {
				if (!entry.isIntersecting) continue;
				entry.target.classList.add("in");
				observer.unobserve(entry.target);
			}
		}, {
			threshold: .18,
			rootMargin: "0px 0px -8% 0px"
		});
		nodes.forEach((node) => observer.observe(node));
		return () => observer.disconnect();
	}, []);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const onKey = (event) => {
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
	function onHeroMove(event) {
		if (event.pointerType !== "mouse") return;
		const el = hero.current;
		if (!el) return;
		const box = el.getBoundingClientRect();
		const px = (event.clientX - box.left) / box.width - .5;
		const py = (event.clientY - box.top) / box.height - .5;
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "site",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("noscript", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: ".reveal{opacity:1;transform:none}" }) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				className: "skip",
				href: "#content",
				children: "Skip to content"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoldField, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StagePointer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "progress",
				ref: progress,
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Intro, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: `nav${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						className: "brand",
						href: "#top",
						onClick: closeMenu,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							className: "brand-seal",
							src: pfp_default,
							alt: "",
							width: 400,
							height: 400
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ZENITH" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "nav-links",
						children: NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: item.href,
							children: item.label
						}) }, item.href))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "nav-burger",
						"aria-expanded": open,
						"aria-label": open ? "Close menu" : "Open menu",
						onClick: () => setOpen((value) => !value),
						children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `menu${open ? " is-open" : ""}`,
				children: NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: item.href,
					onClick: closeMenu,
					children: item.label
				}, item.href))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "content",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "hero",
						id: "top",
						ref: hero,
						onPointerMove: onHeroMove,
						onPointerLeave: () => {
							hero.current?.style.setProperty("--px", "0px");
							hero.current?.style.setProperty("--py", "0px");
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hero-copy",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "eyebrow",
									children: "Growth engineer"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "wordmark",
									children: NAME.split("").map((letter) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "letter",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "foil",
											children: letter
										})
									}, letter))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "roles",
									children: "Moderator · Manager · Ambassador"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "lede",
									children: "I engineer growth for memecoins and utilities. From a quiet room to a timeline that will not sit still."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "cta-row",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										className: "btn btn-solid",
										href: "https://t.me/therealzenithofweb03",
										target: "_blank",
										rel: "noreferrer",
										onPointerMove: magnet,
										onPointerLeave: magnetLeave,
										children: ["Telegram", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { "aria-hidden": "true" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										className: "btn btn-ghost",
										href: "https://x.com/zenithweb03",
										target: "_blank",
										rel: "noreferrer",
										onPointerMove: magnet,
										onPointerLeave: magnetLeave,
										children: "@zenithweb03"
									})]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hero-figure",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "hero-parallax",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "hero-float",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										className: "hero-photo",
										src: banner_default,
										alt: "Zenith seated on a black throne in a black suit, gold crown lit, eyes glowing gold.",
										width: 1500,
										height: 500
									})
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "hero-fade",
								"aria-hidden": "true"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ticker, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "section",
						id: "work",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "split",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "eyebrow reveal",
									children: "The post"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "reveal",
									style: { "--d": "80ms" },
									children: "From zero to a room that answers."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "rule" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "prose reveal",
									style: { "--d": "160ms" },
									children: "The work is simple to say and hard to hold: take a chat that is quiet and make it impossible to ignore. Memecoins. Utilities. The stretch between a silent mention and a timeline that trends."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "prose reveal",
									style: { "--d": "220ms" },
									children: "On 2 December 2026 the account was new and a partnership was already sealed. The next morning was Perpeye — lore first, then the rooms. Moderator, manager, ambassador. Three ways of staying after the announcement post dies."
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "craft-grid",
								children: CRAFT.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "craft-item reveal",
									style: { "--d": `${index * 90}ms` },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "craft-k",
										children: item.k
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: item.v })]
								}, item.k))
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "office-grid",
							children: OFFICES.map((office, index) => {
								const Icon = office.icon;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "reveal",
									style: { "--d": `${index * 100}ms` },
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
										className: "office",
										onPointerMove: (event) => {
											if (event.pointerType !== "mouse") return;
											const el = event.currentTarget;
											const box = el.getBoundingClientRect();
											const px = (event.clientX - box.left) / box.width;
											const py = (event.clientY - box.top) / box.height;
											el.style.setProperty("--rx", `${(.5 - py) * 8}deg`);
											el.style.setProperty("--ry", `${(px - .5) * 10}deg`);
											el.style.setProperty("--mx", `${px * 100}%`);
											el.style.setProperty("--my", `${py * 100}%`);
											el.classList.add("is-hot");
										},
										onPointerLeave: (event) => {
											const el = event.currentTarget;
											el.classList.remove("is-hot");
											el.style.setProperty("--rx", "0deg");
											el.style.setProperty("--ry", "0deg");
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "office-top",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "office-n",
													children: office.n
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
													className: "office-icon",
													strokeWidth: 1.5,
													"aria-hidden": "true"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: office.title }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: office.copy })
										]
									})
								}, office.n);
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "section ink perpeye",
						id: "perpeye",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "watermark",
							"aria-hidden": "true",
							children: "ZENITH"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "perpeye-inner",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "eyebrow reveal",
									children: "Now building"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "reveal",
									style: { "--d": "70ms" },
									children: "Perpeye, before the doors open."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "rule" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "prose reveal",
									style: { "--d": "150ms" },
									children: "A prop firm for affiliates and traders, still pre-launch. I read the lore and took the work. Then I put the project on X, in Telegram, and in Discord — and stayed to push it further."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "link-row reveal",
									style: { "--d": "200ms" },
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											className: "btn btn-solid",
											href: "https://x.com/perpeye_xyz",
											target: "_blank",
											rel: "noreferrer",
											onPointerMove: magnet,
											onPointerLeave: magnetLeave,
											children: ["@perpeye_xyz", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { "aria-hidden": "true" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											className: "btn btn-ghost",
											href: "https://t.me/+f9ycSCJyVLExNTNk",
											target: "_blank",
											rel: "noreferrer",
											onPointerMove: magnet,
											onPointerLeave: magnetLeave,
											children: "Telegram"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											className: "btn btn-ghost",
											href: "https://discord.gg/Y4Z2rZERV",
											target: "_blank",
											rel: "noreferrer",
											onPointerMove: magnet,
											onPointerLeave: magnetLeave,
											children: "Discord"
										})
									]
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "reveal",
								style: { "--d": "180ms" },
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "eyebrow",
										children: "With"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "handle",
										children: "@perpeye_xyz"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "prose",
										children: "Growth for the project, not a spectator seat. From the first reach-out to the rooms filling with people who had not heard the name the day before."
									})
								]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "section",
						id: "signal",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "eyebrow reveal",
								children: "Signal"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "reveal",
								style: { "--d": "60ms" },
								children: "Dispatches from the timeline."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
								className: "timeline",
								children: DISPATCHES.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "reveal",
									style: { "--d": `${index * 70}ms` },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", {
										dateTime: item.iso,
										children: item.date
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("blockquote", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("q", { children: item.quote }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "note",
										children: item.note
									})] })]
								}, item.iso))
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "section ink",
						id: "contact",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "contact-grid",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "eyebrow reveal",
									children: "The door"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "reveal",
									style: { "--d": "70ms" },
									children: "If the room is quiet, write."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "handle reveal",
									style: { "--d": "120ms" },
									children: "@therealzenithofweb03"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "prose reveal",
									style: { "--d": "160ms" },
									children: "Telegram first. X if you would rather talk in public. Launches, communities, ambassador work — memecoins and utilities that actually intend to trend."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "cta-row reveal",
									style: { "--d": "200ms" },
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											className: "btn btn-solid",
											href: "https://t.me/therealzenithofweb03",
											target: "_blank",
											rel: "noreferrer",
											onPointerMove: magnet,
											onPointerLeave: magnetLeave,
											children: ["Open Telegram", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { "aria-hidden": "true" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											className: "btn btn-ghost",
											href: "https://x.com/zenithweb03",
											target: "_blank",
											rel: "noreferrer",
											onPointerMove: magnet,
											onPointerLeave: magnetLeave,
											children: "Follow on X"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "btn btn-ghost",
											onClick: copyHandle,
											children: copied ? "Copied" : "Copy handle"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "sr-only",
									"aria-live": "polite",
									children: copied ? "Telegram handle copied" : ""
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "medallion reveal",
								style: { "--d": "100ms" },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "seal-ring",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: pfp_default,
									alt: "Portrait of Zenith, crowned, gold eyes.",
									width: 400,
									height: 400
								})]
							})]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "foot",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Zenith · Moderator · Manager · Ambassador" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "X @zenithweb03" })]
			})
		]
	});
}
var SplitComponent = Portfolio;
//#endregion
export { SplitComponent as component };
