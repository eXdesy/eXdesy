async function fetchXML(url) {
	const response = await fetch(url);
	if (!response.ok) {
		throw new Error(`Failed to load ${url}: ${response.status}`);
	}
	const xmlText = await response.text();
	return new DOMParser().parseFromString(xmlText, "application/xml");
}

/* ABOUT ME CONTAINER LOADER */
async function loadAboutMeFromXML(url) {
	try {
		const xmlDoc = await fetchXML(url);
		const aboutMe = xmlDoc.querySelectorAll("about");
		const aboutMeContentDiv = document.querySelector(".aboutMe-content");

		aboutMe.forEach(about => {
			["description1", "description2", "description3"].forEach(tag => {
				const node = about.querySelector(tag);
				if (node && node.textContent.trim()) {
					const p = document.createElement("p");
					p.textContent = node.textContent.trim();
					aboutMeContentDiv.appendChild(p);
				}
			});
		});
	} catch (err) {
		console.error(err);
	}
}

/* LOGO SLIDER */
function createLogoSlider() {
	const logosContainer = document.querySelector(".logos");
	const slider = document.createElement("div");
	slider.className = "logos-slider";
	const track = document.createElement("div");
	track.className = "logos-track";
	const logos = [
		"angular.svg",
		"docker.svg",
		"flutterio.svg",
		"adobe.svg",
		"figma.svg",
		"java.svg",
		"javascript.svg",
		"mysql.svg",
		"nodejs.svg",
		"python.svg",
		"sqlite.svg",
		"unity.svg",
		"git.svg",
		"github.svg"
	];

	[...logos, ...logos].forEach(file => {
		const img = document.createElement("img");
		img.src = "img/logo/" + file;
		img.alt = file.replace(/\..+$/, "");
		img.loading = "lazy";
		track.appendChild(img);
	});
	slider.appendChild(track);
	logosContainer.appendChild(slider);
}

/* AWARDS CONTAINER LOADER */
async function loadAwardsStudiesFromXML(url) {
	try {
		const xmlDoc = await fetchXML(url);
		const awardsStudies = xmlDoc.querySelectorAll("awardStudie");
		const awardsContentDiv = document.querySelector(".awards-content");

		awardsStudies.forEach(awardStudie => {
			const title = awardStudie.querySelector("title")?.textContent ?? "";
			const description = awardStudie.querySelector("description")?.textContent ?? "";
			const link = awardStudie.querySelector("link")?.textContent ?? "#";

			const item = document.createElement("article");
			item.className = "awards-content-description";

			const descDiv = document.createElement("div");
			descDiv.className = "awards-content-description-text";

			const h3 = document.createElement("h3");
			h3.textContent = title;
			const p = document.createElement("p");
			p.textContent = description;

			const anchor = document.createElement("a");
			anchor.className = "awards-content-description-button";
			anchor.href = link;
			anchor.target = "_blank";
			anchor.rel = "noopener noreferrer";
			anchor.setAttribute("aria-label", `Open ${title}`);
			anchor.textContent = "↗";

			descDiv.append(h3, p);
			item.append(descDiv, anchor);
			awardsContentDiv.appendChild(item);
		});
	} catch (err) {
		console.error(err);
	}
}

/* WORK CONTAINER LOADER */
async function loadWorksFromXML(url) {
	try {
		const xmlDoc = await fetchXML(url);
		const works = xmlDoc.querySelectorAll("work");
		const worksContentDiv = document.querySelector(".works-content");

		works.forEach(work => {
			const title = work.querySelector("title")?.textContent ?? "";
			const description = work.querySelector("description")?.textContent ?? "";
			const link = work.querySelector("link")?.textContent ?? "#";
			const photo = work.querySelector("photo")?.textContent ?? "";

			const card = document.createElement("article");
			card.className = "work-card";

			const photoDiv = document.createElement("div");
			photoDiv.className = "works-content-photo";
			if (photo) {
				photoDiv.style.backgroundImage = `url('${photo}')`;
			}

			const textDiv = document.createElement("div");
			textDiv.className = "works-content-description";

			const descDiv = document.createElement("div");
			descDiv.className = "works-content-description-text";

			const h3 = document.createElement("h3");
			h3.textContent = title;
			const p = document.createElement("p");
			p.textContent = description;

			const anchor = document.createElement("a");
			anchor.className = "works-content-description-button";
			anchor.href = link;
			anchor.target = "_blank";
			anchor.rel = "noopener noreferrer";
			anchor.setAttribute("aria-label", `View ${title}`);
			anchor.textContent = "↗";

			descDiv.append(h3, p);
			textDiv.append(descDiv, anchor);
			card.append(photoDiv, textDiv);
			worksContentDiv.appendChild(card);
		});
	} catch (err) {
		console.error(err);
	}
}

/* INSIGHTS CONTAINER LOADER */
async function loadInsightsFromXML(url) {
	try {
		const xmlDoc = await fetchXML(url);
		const insights = xmlDoc.querySelectorAll("insight");
		const insightsContentDiv = document.querySelector(".insights-content");

		insights.forEach(insight => {
			const title = insight.querySelector("title")?.textContent ?? "";
			const description = insight.querySelector("description")?.textContent ?? "";
			const photo = insight.querySelector("photo")?.textContent ?? "";

			const card = document.createElement("article");
			card.className = "insights-content-description";

			const photoDiv = document.createElement("div");
			photoDiv.className = "insights-content-description-photo";
			if (photo) {
				photoDiv.style.backgroundImage = `url('${photo}')`;
			}

			const textDiv = document.createElement("div");
			textDiv.className = "insights-content-description-text";

			const h3 = document.createElement("h3");
			h3.textContent = title;
			const p = document.createElement("p");
			p.textContent = description;

			textDiv.append(h3, p);
			card.append(photoDiv, textDiv);
			insightsContentDiv.appendChild(card);
		});
	} catch (err) {
		console.error(err);
	}
}

/* OPINIONS CONTAINER LOADER */
let currentIndex = 1;
let opinions = [];
const slider = document.getElementById("opinionsSlider");
const quoteEl = document.getElementById("opinionQuote");

async function loadOpinionsFromXML(url) {
	try {
		const xmlDoc = await fetchXML(url);
		const opinionNodes = xmlDoc.querySelectorAll("opinion");

		opinions = Array.from(opinionNodes).map(opinion => ({
			name: opinion.querySelector("name")?.textContent ?? "",
			role: opinion.querySelector("role")?.textContent ?? "",
			photo: opinion.querySelector("photo")?.textContent ?? "",
			quote: opinion.querySelector("quote")?.textContent ?? "",
			link: opinion.querySelector("link")?.textContent ?? "#"
		}));

		if (opinions.length > 0) {
			currentIndex = Math.min(currentIndex, opinions.length - 1);
			updateQuote(opinions[currentIndex].quote);
			createOpinionsBlock();
		}
	} catch (err) {
		console.error(err);
	}
}

function createOpinionsBlock() {
	slider.innerHTML = "";
	const count = Math.min(3, opinions.length);
	const visibleIndexes = count === 3
		? [
			(currentIndex - 1 + opinions.length) % opinions.length,
			currentIndex,
			(currentIndex + 1) % opinions.length
		]
		: opinions.map((_, idx) => idx);

	visibleIndexes.forEach(i => {
		const { name, role, photo, quote, link } = opinions[i];
		const card = document.createElement("button");
		card.type = "button";
		card.className = "opinion-card" + (i === currentIndex ? " active" : "");

		const img = document.createElement("img");
		img.src = photo;
		img.alt = name;
		img.loading = "lazy";

		const h3 = document.createElement("h3");
		h3.textContent = name;

		const p = document.createElement("p");
		p.textContent = role;

		card.append(img, h3, p);

		card.addEventListener("click", () => {
			if (i === currentIndex) {
				window.open(link, "_blank", "noopener,noreferrer");
			} else {
				currentIndex = i;
				updateQuote(quote);
				createOpinionsBlock();
			}
		});

		slider.appendChild(card);
	});
}

function updateQuote(quote) {
	quoteEl.style.opacity = 0;
	setTimeout(() => {
		quoteEl.textContent = quote ? `“${quote}”` : "";
		quoteEl.style.opacity = 1;
	}, 180);
}

/* INIT */
createLogoSlider();
Promise.all([
	loadAboutMeFromXML("xml/aboutMe.xml"),
	loadAwardsStudiesFromXML("xml/awardsStudies.xml"),
	loadWorksFromXML("xml/works.xml"),
	loadInsightsFromXML("xml/insights.xml"),
	loadOpinionsFromXML("xml/opinions.xml")
]).then(() => {
	if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
		gsap.registerPlugin(ScrollTrigger);
		ScrollTrigger.config({ ignoreMobileResize: true });

		const scrollArea = document.querySelector(".scroll");
		const items = scrollArea?.querySelectorAll("ul li");
		if (scrollArea && items.length > 0) {
			gsap.set(items, { opacity: i => (i !== 0 ? 0.25 : 1) });
			const dimmer = gsap.timeline()
				.to(Array.from(items).slice(1), { opacity: 1, stagger: 0.5 })
				.to(Array.from(items).slice(0, -1), { opacity: 0.25, stagger: 0.5 }, 0);
			ScrollTrigger.create({
				trigger: scrollArea,
				start: "top center",
				end: "bottom center",
				animation: dimmer,
				scrub: 0.25
			});
		}

		if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			const revealTargets = [
				".aboutMe-content p",
				".awards-content-description",
				".work-card",
				".insights-content-description",
				".opinions",
				".talk-section .talk-hub"
			];

			revealTargets.forEach(selector => {
				const elements = gsap.utils.toArray(selector);
				if (elements.length === 0) return;

				gsap.from(elements, {
					y: 32,
					opacity: 0,
					duration: 0.7,
					stagger: 0.1,
					ease: "power3.out",
					clearProps: "transform,opacity",
					scrollTrigger: {
						trigger: elements[0],
						start: "top 88%",
						once: true
					}
				});
			});
		}

		ScrollTrigger.refresh();
	}
});
