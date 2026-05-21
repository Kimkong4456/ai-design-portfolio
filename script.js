const works = [
  { project: "万花玫境", title: "玫境主视觉 01", src: "assets/万花玫境__IMG_6276.JPG" },
  { project: "万花玫境", title: "玫境主视觉 02", src: "assets/万花玫境__IMG_6274.JPG" },
  { project: "万花玫境", title: "玫境主视觉 03", src: "assets/万花玫境__IMG_6275.JPG" },
  { project: "万花玫境", title: "玫境长图", src: "assets/万花玫境__IMG_6279.PNG" },
  { project: "0502生日杯", title: "横版单品 01", src: "assets/0502生日杯_1___横版单品1.jpg" },
  { project: "0502生日杯", title: "横版单品 02", src: "assets/0502生日杯_1___横版单品2.jpg" },
  { project: "0502生日杯", title: "横版组合", src: "assets/0502生日杯_1___横版组合.jpg" },
  { project: "520得物专供KV", title: "520 专供 KV", src: "assets/520得物专供kv__IMG_6262.png" },
  { project: "青绿小熊", title: "青绿小熊 01", src: "assets/青绿小熊__IMG_6270.JPG" },
  { project: "青绿小熊", title: "青绿小熊 02", src: "assets/青绿小熊__IMG_6267.JPG" },
  { project: "青绿小熊", title: "青绿小熊 03", src: "assets/青绿小熊__IMG_6269.JPG" },
  { project: "青绿小熊", title: "青绿小熊 04", src: "assets/青绿小熊__IMG_6268.JPG" },
  { project: "网球小熊", title: "网球小熊 01", src: "assets/网球小熊__微信图片_20260428105023_8_39.jpg" },
  { project: "网球小熊", title: "悬空小熊", src: "assets/网球小熊__悬空小熊_拷贝.jpg" },
  { project: "网球小熊", title: "网球小熊 02", src: "assets/网球小熊__微信图片_20260428105022_6_39.jpg" },
  { project: "网球小熊", title: "网球小熊 03", src: "assets/网球小熊__9454.JPG" },
  { project: "网球小熊", title: "网球小熊 04", src: "assets/网球小熊__9455.JPG" },
  { project: "网球小熊", title: "网球小熊 05", src: "assets/网球小熊__515.JPG" },
  { project: "网球小熊", title: "打球小熊", src: "assets/网球小熊__打球小熊_拷贝_1.jpg" },
  { project: "网球小熊", title: "网球小熊 06", src: "assets/网球小熊__微信图片_20260428105022_7_39.jpg" },
  { project: "网球小熊", title: "站立小熊", src: "assets/网球小熊__站立小熊_拷贝_1.jpg" },
  { project: "杯套", title: "杯套场景 01", src: "assets/杯套__fd451828b6ec63ee75c41dac97efa4e4.JPG" },
  { project: "杯套", title: "杯套场景 02", src: "assets/杯套__14e0556235ec6caf3eca25e72fa350ff.JPG" },
  { project: "杯套", title: "杯套场景 03", src: "assets/杯套__7c4435c023b495f4c9ab85a64b478518.JPG" },
  { project: "春序", title: "春序主视觉", src: "assets/春序__IMG_6272.JPG" },
  { project: "春序", title: "春序长图", src: "assets/春序__IMG_6273.PNG" },
  { project: "颈枕", title: "颈枕场景 01", src: "assets/颈枕___20Image_2085_2.png" },
  { project: "颈枕", title: "颈枕场景 02", src: "assets/颈枕___E6_98_9F_E5_B7_B4_E5_85_8B_E5_B0_8F_E7_86_8A_E9_A2_88_E6_9E_95_E5_95_86_E4_B8_9A_E6_91_84_E5_BD_B1_5__E6_A4_85_E8_83_8C_E6_8C_82_E6_94_BE_E5_9C_BA_E6_99_AF.png" },
  { project: "颈枕", title: "颈枕场景 03", src: "assets/颈枕___E9_A2_88_E6_9E_95_E4_BF_AF_E8_A7_86_E5_85_A8_E8_BA_AB_E7_89_B9_E5_86_99.png" },
  { project: "颈枕", title: "颈枕场景 04", src: "assets/颈枕___E5_8F_8C_E6_89_8B_E6_89_98_E4_B8_BE_E9_A2_88_E6_9E_95_E5_85_A8_E8_BA_AB_E5_B1_95_E7_A4_BA.png" },
  { project: "颈枕", title: "颈枕场景 05", src: "assets/颈枕___E5_8A_9E_E5_85_AC_E5_AE_A4_E5_8D_88_E4_BC_91__E6_89_8B_E9_83_A8_E8_B0_83_E6_95_B4_E7_89_B9_E5_86_99.png" }
];

const projects = [...new Set(works.map((work) => work.project))];
const projectList = document.querySelector("#projectList");
const filterBar = document.querySelector("#filterBar");
const galleryGrid = document.querySelector("#galleryGrid");
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightboxImage");
const lightboxCaption = document.querySelector("#lightboxCaption");
const lightboxClose = document.querySelector("#lightboxClose");
const cursorAura = document.querySelector(".cursor-aura");

let activeProject = "全部";

function renderProjects() {
  projectList.innerHTML = projects.map((project) => {
    const count = works.filter((work) => work.project === project).length;
    const cover = works.find((work) => work.project === project).src;
    return `
      <button class="project-item" type="button" data-filter="${project}">
        <img src="${cover}" alt="" loading="lazy">
        <span class="project-code">Room ${String(projects.indexOf(project) + 1).padStart(2, "0")}</span>
        <strong>${project}</strong>
        <span>${count} images</span>
      </button>
    `;
  }).join("");
}

function renderFilters() {
  const filters = ["全部", ...projects];
  filterBar.innerHTML = filters.map((project) => `
    <button class="filter-button ${project === activeProject ? "is-active" : ""}" type="button" data-filter="${project}">
      ${project}
    </button>
  `).join("");
}

function renderGallery() {
  const filtered = activeProject === "全部" ? works : works.filter((work) => work.project === activeProject);
  galleryGrid.innerHTML = filtered.map((work, index) => `
    <button class="work-card" type="button" data-index="${works.indexOf(work)}">
      <span class="work-number">${String(index + 1).padStart(2, "0")}</span>
      <img src="${work.src}" alt="${work.project} - ${work.title}" loading="${index < 6 ? "eager" : "lazy"}">
      <span class="work-meta">
        <strong>${work.project}</strong>
        <span>${work.title}</span>
      </span>
    </button>
  `).join("");
}

function setFilter(project) {
  activeProject = project;
  renderFilters();
  renderGallery();
}

function openLightbox(work) {
  lightboxImage.src = work.src;
  lightboxImage.alt = `${work.project} - ${work.title}`;
  lightboxCaption.textContent = `${work.project} / ${work.title}`;
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
}

document.addEventListener("click", (event) => {
  const filterButton = event.target.closest("[data-filter]");
  if (filterButton) {
    setFilter(filterButton.dataset.filter);
    document.querySelector("#gallery").scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }

  const workCard = event.target.closest(".work-card");
  if (workCard) {
    openLightbox(works[Number(workCard.dataset.index)]);
  }
});

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeLightbox();
});

document.addEventListener("pointermove", (event) => {
  document.documentElement.style.setProperty("--cursor-x", `${event.clientX}px`);
  document.documentElement.style.setProperty("--cursor-y", `${event.clientY}px`);
  if (cursorAura) cursorAura.classList.add("is-visible");
});

document.addEventListener("pointerleave", () => {
  if (cursorAura) cursorAura.classList.remove("is-visible");
});

document.addEventListener("pointerover", (event) => {
  const card = event.target.closest(".work-card, .project-item");
  if (card) card.classList.add("is-focused");
});

document.addEventListener("pointerout", (event) => {
  const card = event.target.closest(".work-card, .project-item");
  if (card) card.classList.remove("is-focused");
});

renderProjects();
renderFilters();
renderGallery();
