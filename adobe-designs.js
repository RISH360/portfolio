document.addEventListener('DOMContentLoaded', () => {
  // ==================== 1. CUSTOM CURSOR & NAV ====================
  const cursorDot = document.getElementById('cursor-dot');
  const cursorRing = document.getElementById('cursor-ring');
  let mouseX = -100, mouseY = -100;
  let ringX = -100, ringY = -100;

  if (window.matchMedia('(pointer: fine)').matches && cursorDot && cursorRing) {
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
    });

    function animateCursor() {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      cursorRing.style.transform = `translate(${ringX}px, ${ringY}px)`;
      requestAnimationFrame(animateCursor);
    }
    animateCursor();
  }

  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
    });
  }

  const scrollProgress = document.getElementById('scroll-progress');
  window.addEventListener('scroll', () => {
    if (!scrollProgress) return;
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
    scrollProgress.style.width = `%`;
  });

  // ==================== 2. DESIGN POSTS DATA ====================
  const POSTS = [
    {
        "id":  "p-1",
        "tools":  [
                      "Adobe Photoshop",
                      "Color Grading",
                      "Poster Art"
                  ],
        "desc":  "High-impact promotional poster composition with neon lighting, cyber-wave typography, and layered photo manipulation.",
        "image":  "assets/images/poster-cyber-wave.jpg",
        "category":  "posters",
        "title":  "Cyber Retro Wave Event 02",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-2",
        "tools":  [
                      "Adobe Photoshop",
                      "Photo Manipulation",
                      "Event Flyer"
                  ],
        "desc":  "Weekend DJ \u0026 live club event poster engineered with dramatic contrast, glow accents, and bold editorial type.",
        "image":  "assets/images/poster-night-party.jpg",
        "category":  "posters",
        "title":  "Night Club Party Weekend",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-3",
        "tools":  [
                      "Adobe Illustrator",
                      "Vector Art",
                      "Campaign"
                  ],
        "desc":  "Festive holiday retail campaign visual featuring vector illustration, seasonal palette, and conversion-focused hierarchy.",
        "image":  "assets/images/poster-xmas-festive.jpg",
        "category":  "posters",
        "title":  "Merry Xmas Festive Sale",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-4",
        "tools":  [
                      "Adobe Illustrator",
                      "Adobe Photoshop",
                      "Product Ad"
                  ],
        "desc":  "3D glowing hardware product creative designed for high-converting digital ads and social campaigns.",
        "image":  "assets/images/poster-cyber-mouse.jpg",
        "category":  "posters",
        "title":  "Cyber Tech Gaming Mouse",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-5",
        "tools":  [
                      "Adobe Photoshop",
                      "Social Media",
                      "Travel Creative"
                  ],
        "desc":  "Adventure tourism social media poster for TripSogo highlighting island escapes and vibrant travel storytelling.",
        "image":  "assets/images/adventure tourism post 01.jpg",
        "category":  "posters",
        "title":  "Agatti Island Tourism",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-6",
        "tools":  [
                      "Adobe Photoshop",
                      "Layout Design",
                      "Brand Ad"
                  ],
        "desc":  "Promotional travel \u0026 destination social post built for high engagement across Instagram and Meta feeds.",
        "image":  "assets/images/tripsogo (2).jpg",
        "category":  "posters",
        "title":  "TripSogo Travel Feature",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-7",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/01 new.jpg",
        "category":  "posters",
        "title":  "01 new",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-8",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/April fool 01.jpg",
        "category":  "posters",
        "title":  "April fool 01",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-9",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/Army day 6.jpg",
        "category":  "posters",
        "title":  "Army day 6",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-10",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/bakrid poster.jpg",
        "category":  "posters",
        "title":  "bakrid poster",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-11",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/biological diversity post 02.png",
        "category":  "posters",
        "title":  "biological diversity post 02",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-12",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/biological diversity.jpg",
        "category":  "posters",
        "title":  "biological diversity",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-13",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/book day n.jpg",
        "category":  "posters",
        "title":  "book day n",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-14",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/christmas 2025 poster 2.jpg",
        "category":  "posters",
        "title":  "christmas 2025 poster 2",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-15",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/Dinero copy.jpg",
        "category":  "posters",
        "title":  "Dinero copy",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-16",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/easter.jpg",
        "category":  "posters",
        "title":  "easter",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-17",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/finchscan.jpg",
        "category":  "posters",
        "title":  "finchscan",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-18",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/finergy 176 post 01 n.png",
        "category":  "posters",
        "title":  "finergy 176 post 01 n",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-19",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/FINERGY FUTURE POWER bakrid post 02 c.jpg",
        "category":  "posters",
        "title":  "FINERGY FUTURE POWER bakrid post 02 c",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-20",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/FINERGY FUTURE POWER iphone giveway poster 01.jpg",
        "category":  "posters",
        "title":  "FINERGY FUTURE POWER iphone giveway poster 01",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-21",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/FINERGY FUTURE POWER Nabidinam poster 01.jpg",
        "category":  "posters",
        "title":  "FINERGY FUTURE POWER Nabidinam poster 01",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-22",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/Finergy Future Power post 06.6.png",
        "category":  "posters",
        "title":  "Finergy Future Power post 06.6",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-23",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/FINERGY FUTURE POWER POST 07.jpg",
        "category":  "posters",
        "title":  "FINERGY FUTURE POWER POST 07",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-24",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/Finergy Future Power post 08.2.jpg",
        "category":  "posters",
        "title":  "Finergy Future Power post 08.2",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-25",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/Finergy Future Power post 09.jpg",
        "category":  "posters",
        "title":  "Finergy Future Power post 09",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-26",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/finergy post 02.jpg",
        "category":  "posters",
        "title":  "finergy post 02",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-27",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/finergy solar copy.jpg",
        "category":  "posters",
        "title":  "finergy solar copy",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-28",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/finnest onam fucntion poster 01.jpg",
        "category":  "posters",
        "title":  "finnest onam fucntion poster 01",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-29",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/Gandhi Jayanti post.jpg",
        "category":  "posters",
        "title":  "Gandhi Jayanti post",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-30",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/Ganesh Chaturthi poster 01.jpg",
        "category":  "posters",
        "title":  "Ganesh Chaturthi poster 01",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-31",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/Gemini_Generated_Image_11a7c634a7dab783ewgf.png",
        "category":  "posters",
        "title":  "Gemini Generated Image 11a7c634a7dab783ewgf",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-32",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/Gemini_Generated_Image_2thkm2thkm2thkm2.png",
        "category":  "posters",
        "title":  "Gemini Generated Image 2thkm2thkm2thkm2",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-33",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/halloween poster 01.jpg",
        "category":  "posters",
        "title":  "halloween poster 01",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-34",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/Happy Gandhi Jayanti n.jpg",
        "category":  "posters",
        "title":  "Happy Gandhi Jayanti n",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-35",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/Happy World Children’s Day copy.jpg",
        "category":  "posters",
        "title":  "Happy World Children’s Day copy",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-36",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/Independence day 02.jpg",
        "category":  "posters",
        "title":  "Independence day 02",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-37",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/Independence day finergy.jpg",
        "category":  "posters",
        "title":  "Independence day finergy",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-38",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/Independence day.jpg",
        "category":  "posters",
        "title":  "Independence day",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-39",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/Insight foundation poster 01.jpg",
        "category":  "posters",
        "title":  "Insight foundation poster 01",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-40",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/International Day of Democracy 01.jpg",
        "category":  "posters",
        "title":  "International Day of Democracy 01",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-41",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/international day of friendship 01.jpg",
        "category":  "posters",
        "title":  "international day of friendship 01",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-42",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/international literacy day 01.jpg",
        "category":  "posters",
        "title":  "international literacy day 01",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-43",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/international nurse day.png",
        "category":  "posters",
        "title":  "international nurse day",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-44",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/Mammotty Award N.jpg",
        "category":  "posters",
        "title":  "Mammotty Award N",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-45",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/Museum Day Post 01.png",
        "category":  "posters",
        "title":  "Museum Day Post 01",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-46",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/Nabidinam poster 01.jpg",
        "category":  "posters",
        "title":  "Nabidinam poster 01",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-47",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/national sports day n.jpg",
        "category":  "posters",
        "title":  "national sports day n",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-48",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/national technology day 02.jpg",
        "category":  "posters",
        "title":  "national technology day 02",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-49",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/onam poster 01.jpg",
        "category":  "posters",
        "title":  "onam poster 01",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-50",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/ponmani poster 01 copy.jpg",
        "category":  "posters",
        "title":  "ponmani poster 01 copy",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-51",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/ponmani poster 02 copy.jpg",
        "category":  "posters",
        "title":  "ponmani poster 02 copy",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-52",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/poster-cyber-mouse.jpg",
        "category":  "posters",
        "title":  "poster cyber mouse",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-53",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/poster-cyber-wave.jpg",
        "category":  "posters",
        "title":  "poster cyber wave",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-54",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/poster-night-party.jpg",
        "category":  "posters",
        "title":  "poster night party",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-55",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/poster-xmas-festive.jpg",
        "category":  "posters",
        "title":  "poster xmas festive",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-56",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/qatar finnest poster 01.jpg",
        "category":  "posters",
        "title":  "qatar finnest poster 01",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-57",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/Ramdan kareem poster Nw.jpg",
        "category":  "posters",
        "title":  "Ramdan kareem poster Nw",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-58",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/Republic Day New.jpg",
        "category":  "posters",
        "title":  "Republic Day New",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-59",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/south africa finnest poster 01.jpg",
        "category":  "posters",
        "title":  "south africa finnest poster 01",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-60",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/Sports Event Post 01.jpg",
        "category":  "posters",
        "title":  "Sports Event Post 01",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-61",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/Sreekrishna jayanthi poster 01.jpg",
        "category":  "posters",
        "title":  "Sreekrishna jayanthi poster 01",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-62",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/sunfix 1.jpg",
        "category":  "posters",
        "title":  "sunfix 1",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-63",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/sunfix solar post 04.jpg",
        "category":  "posters",
        "title":  "sunfix solar post 04",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-64",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/tea day post.png",
        "category":  "posters",
        "title":  "tea day post",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-65",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/teachers day 01.jpg",
        "category":  "posters",
        "title":  "teachers day 01",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-66",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/tripsogo (2).jpg",
        "category":  "posters",
        "title":  "tripsogo (2)",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-67",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/uae finswap poster 01.jpg",
        "category":  "posters",
        "title":  "uae finswap poster 01",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-68",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/United Nations Day.jpg",
        "category":  "posters",
        "title":  "United Nations Day",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-69",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/valentines day N.jpg",
        "category":  "posters",
        "title":  "valentines day N",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-70",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/VALENTINES DAY POSTER.jpg",
        "category":  "posters",
        "title":  "VALENTINES DAY POSTER",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-71",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/Vijayadashami Poster 01.jpg",
        "category":  "posters",
        "title":  "Vijayadashami Poster 01",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-72",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/Vishu 03 N.jpg",
        "category":  "posters",
        "title":  "Vishu 03 N",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-73",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/Vishu N.jpg",
        "category":  "posters",
        "title":  "Vishu N",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-74",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/Vishu.jpg",
        "category":  "posters",
        "title":  "Vishu",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-75",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/World Cities Day post 02.jpg",
        "category":  "posters",
        "title":  "World Cities Day post 02",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-76",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/world creativity n.jpg",
        "category":  "posters",
        "title":  "world creativity n",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-77",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/World Food Day 01.jpg",
        "category":  "posters",
        "title":  "World Food Day 01",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-78",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/world nature conservation day 01.jpg",
        "category":  "posters",
        "title":  "world nature conservation day 01",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-79",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/World Photography Day 01.jpg",
        "category":  "posters",
        "title":  "World Photography Day 01",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-80",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/World Photography Day 02.png",
        "category":  "posters",
        "title":  "World Photography Day 02",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-81",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/world population day 01.jpg",
        "category":  "posters",
        "title":  "world population day 01",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-82",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/world population day finergy 01.jpg",
        "category":  "posters",
        "title":  "world population day finergy 01",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-83",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/world tourism day n.jpg",
        "category":  "posters",
        "title":  "world tourism day n",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-84",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/world wide web day 01.jpg",
        "category":  "posters",
        "title":  "world wide web day 01",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-85",
        "tools":  [
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "Poster Design"
                  ],
        "desc":  "Posters creative designed in Adobe Creative Suite.",
        "image":  "assets/images/posters/World wildlife day copy.jpg",
        "category":  "posters",
        "title":  "World wildlife day copy",
        "categoryLabel":  "Posters"
    },
    {
        "id":  "p-86",
        "tools":  [
                      "Adobe Illustrator",
                      "Print Design",
                      "Visiting Card"
                  ],
        "desc":  "Visiting Card creative designed in Adobe Creative Suite.",
        "image":  "assets/images/visiting card/1.png",
        "category":  "visiting-card",
        "title":  "1",
        "categoryLabel":  "Visiting Card"
    },
    {
        "id":  "p-87",
        "tools":  [
                      "Adobe Illustrator",
                      "Print Design",
                      "Visiting Card"
                  ],
        "desc":  "Visiting Card creative designed in Adobe Creative Suite.",
        "image":  "assets/images/visiting card/Black and Purple Simple Business Card.jpg",
        "category":  "visiting-card",
        "title":  "Black and Purple Simple Business Card",
        "categoryLabel":  "Visiting Card"
    },
    {
        "id":  "p-88",
        "tools":  [
                      "Adobe Illustrator",
                      "Print Design",
                      "Visiting Card"
                  ],
        "desc":  "Visiting Card creative designed in Adobe Creative Suite.",
        "image":  "assets/images/visiting card/Blue and Black Modern Business Card Landscape.jpg",
        "category":  "visiting-card",
        "title":  "Blue and Black Modern Business Card Landscape",
        "categoryLabel":  "Visiting Card"
    },
    {
        "id":  "p-89",
        "tools":  [
                      "Adobe Illustrator",
                      "Print Design",
                      "Visiting Card"
                  ],
        "desc":  "Visiting Card creative designed in Adobe Creative Suite.",
        "image":  "assets/images/visiting card/Purple Black and Pink Modern Professional Business Card.jpg",
        "category":  "visiting-card",
        "title":  "Purple Black and Pink Modern Professional Business Card",
        "categoryLabel":  "Visiting Card"
    },
    {
        "id":  "p-90",
        "tools":  [
                      "Adobe Illustrator",
                      "Print Design",
                      "Visiting Card"
                  ],
        "desc":  "Visiting Card creative designed in Adobe Creative Suite.",
        "image":  "assets/images/visiting card/Red and Beige Minimalist Restaurant Business Card.jpg",
        "category":  "visiting-card",
        "title":  "Red and Beige Minimalist Restaurant Business Card",
        "categoryLabel":  "Visiting Card"
    },
    {
        "id":  "p-91",
        "tools":  [
                      "Adobe Illustrator",
                      "Print Design",
                      "Visiting Card"
                  ],
        "desc":  "Visiting Card creative designed in Adobe Creative Suite.",
        "image":  "assets/images/visiting card/Red and Black Modern Corporate Business Card.jpg",
        "category":  "visiting-card",
        "title":  "Red and Black Modern Corporate Business Card",
        "categoryLabel":  "Visiting Card"
    },
    {
        "id":  "p-92",
        "tools":  [
                      "Adobe Illustrator",
                      "Print Design",
                      "Visiting Card"
                  ],
        "desc":  "Visiting Card creative designed in Adobe Creative Suite.",
        "image":  "assets/images/visiting card/Red and Yellow Indian Style Business Card.jpg",
        "category":  "visiting-card",
        "title":  "Red and Yellow Indian Style Business Card",
        "categoryLabel":  "Visiting Card"
    },
    {
        "id":  "p-93",
        "tools":  [
                      "Adobe Illustrator",
                      "Print Design",
                      "Visiting Card"
                  ],
        "desc":  "Visiting Card creative designed in Adobe Creative Suite.",
        "image":  "assets/images/visiting card/Visiting Card backCZVZVZ.jpg",
        "category":  "visiting-card",
        "title":  "Visiting Card backCZVZVZ",
        "categoryLabel":  "Visiting Card"
    },
    {
        "id":  "p-94",
        "tools":  [
                      "Adobe Illustrator",
                      "Corporate Identity",
                      "Letter Head"
                  ],
        "desc":  "Letter Head creative designed in Adobe Creative Suite.",
        "image":  "assets/images/letter head/Finergy l4.jpg",
        "category":  "letter-head",
        "title":  "Finergy l4",
        "categoryLabel":  "Letter Head"
    },
    {
        "id":  "p-95",
        "tools":  [
                      "Adobe Illustrator",
                      "Corporate Identity",
                      "Letter Head"
                  ],
        "desc":  "Letter Head creative designed in Adobe Creative Suite.",
        "image":  "assets/images/letter head/Screenshot 2026-12-21 221849.png",
        "category":  "letter-head",
        "title":  "Screenshot 2026 12 21 221849",
        "categoryLabel":  "Letter Head"
    },
    {
        "id":  "p-96",
        "tools":  [
                      "Adobe Illustrator",
                      "Corporate Identity",
                      "Letter Head"
                  ],
        "desc":  "Letter Head creative designed in Adobe Creative Suite.",
        "image":  "assets/images/letter head/Screenshot 2026-12-21 222154.png",
        "category":  "letter-head",
        "title":  "Screenshot 2026 12 21 222154",
        "categoryLabel":  "Letter Head"
    },
    {
        "id":  "p-97",
        "tools":  [
                      "Adobe Illustrator",
                      "Brand Identity",
                      "Logo Design"
                  ],
        "desc":  "Logo creative designed in Adobe Creative Suite.",
        "image":  "assets/images/logo/Black and Green Modern Technology Logo.jpg",
        "category":  "logo",
        "title":  "Black and Green Modern Technology Logo",
        "categoryLabel":  "Logo"
    },
    {
        "id":  "p-98",
        "tools":  [
                      "Adobe Illustrator",
                      "Brand Identity",
                      "Logo Design"
                  ],
        "desc":  "Logo creative designed in Adobe Creative Suite.",
        "image":  "assets/images/logo/Black and White Minimalist Brand Logo.jpg",
        "category":  "logo",
        "title":  "Black and White Minimalist Brand Logo",
        "categoryLabel":  "Logo"
    },
    {
        "id":  "p-99",
        "tools":  [
                      "Adobe Illustrator",
                      "Brand Identity",
                      "Logo Design"
                  ],
        "desc":  "Logo creative designed in Adobe Creative Suite.",
        "image":  "assets/images/logo/Black and White Modern Automotive Logo.jpg",
        "category":  "logo",
        "title":  "Black and White Modern Automotive Logo",
        "categoryLabel":  "Logo"
    },
    {
        "id":  "p-100",
        "tools":  [
                      "Adobe Illustrator",
                      "Brand Identity",
                      "Logo Design"
                  ],
        "desc":  "Logo creative designed in Adobe Creative Suite.",
        "image":  "assets/images/logo/Black and White Modern Typographic Company Logo.jpg",
        "category":  "logo",
        "title":  "Black and White Modern Typographic Company Logo",
        "categoryLabel":  "Logo"
    },
    {
        "id":  "p-101",
        "tools":  [
                      "Adobe Illustrator",
                      "Brand Identity",
                      "Logo Design"
                  ],
        "desc":  "Logo creative designed in Adobe Creative Suite.",
        "image":  "assets/images/logo/Green and Beige Minimalist Matcha Cafe Logo.jpg",
        "category":  "logo",
        "title":  "Green and Beige Minimalist Matcha Cafe Logo",
        "categoryLabel":  "Logo"
    },
    {
        "id":  "p-102",
        "tools":  [
                      "Adobe Illustrator",
                      "Brand Identity",
                      "Logo Design"
                  ],
        "desc":  "Logo creative designed in Adobe Creative Suite.",
        "image":  "assets/images/logo/Green and White Minimalist Coffee Shop Logo.jpg",
        "category":  "logo",
        "title":  "Green and White Minimalist Coffee Shop Logo",
        "categoryLabel":  "Logo"
    },
    {
        "id":  "p-103",
        "tools":  [
                      "Adobe Illustrator",
                      "Brand Identity",
                      "Logo Design"
                  ],
        "desc":  "Logo creative designed in Adobe Creative Suite.",
        "image":  "assets/images/logo/Green and White Minimalist Nature Icon Agriculture Logo.jpg",
        "category":  "logo",
        "title":  "Green and White Minimalist Nature Icon Agriculture Logo",
        "categoryLabel":  "Logo"
    },
    {
        "id":  "p-104",
        "tools":  [
                      "Adobe Illustrator",
                      "Brand Identity",
                      "Logo Design"
                  ],
        "desc":  "Logo creative designed in Adobe Creative Suite.",
        "image":  "assets/images/logo/Red And White Minimalist Eagle Brand Emblem Logo.jpg",
        "category":  "logo",
        "title":  "Red And White Minimalist Eagle Brand Emblem Logo",
        "categoryLabel":  "Logo"
    },
    {
        "id":  "p-105",
        "tools":  [
                      "Adobe InDesign",
                      "Adobe Illustrator",
                      "Brochure"
                  ],
        "desc":  "Brochure creative designed in Adobe Creative Suite.",
        "image":  "assets/images/brochures/01/1_Envoke Event Management brochure 07.jpg",
        "category":  "brochure",
        "title":  "1 Envoke Event Management brochure 07",
        "categoryLabel":  "Brochure"
    },
    {
        "id":  "p-106",
        "tools":  [
                      "Adobe InDesign",
                      "Adobe Illustrator",
                      "Brochure"
                  ],
        "desc":  "Brochure creative designed in Adobe Creative Suite.",
        "image":  "assets/images/brochures/01/2_Envoke Event Management brochure 07.jpg",
        "category":  "brochure",
        "title":  "2 Envoke Event Management brochure 07",
        "categoryLabel":  "Brochure"
    },
    {
        "id":  "p-107",
        "tools":  [
                      "Adobe InDesign",
                      "Adobe Illustrator",
                      "Brochure"
                  ],
        "desc":  "Brochure creative designed in Adobe Creative Suite.",
        "image":  "assets/images/brochures/01/3_Envoke Event Management brochure 07.jpg",
        "category":  "brochure",
        "title":  "3 Envoke Event Management brochure 07",
        "categoryLabel":  "Brochure"
    },
    {
        "id":  "p-108",
        "tools":  [
                      "Adobe InDesign",
                      "Adobe Illustrator",
                      "Brochure"
                  ],
        "desc":  "Brochure creative designed in Adobe Creative Suite.",
        "image":  "assets/images/brochures/01/4_Envoke Event Management brochure 07.jpg",
        "category":  "brochure",
        "title":  "4 Envoke Event Management brochure 07",
        "categoryLabel":  "Brochure"
    },
    {
        "id":  "p-109",
        "tools":  [
                      "Adobe InDesign",
                      "Adobe Illustrator",
                      "Brochure"
                  ],
        "desc":  "Brochure creative designed in Adobe Creative Suite.",
        "image":  "assets/images/brochures/01/5_Envoke Event Management brochure 07.jpg",
        "category":  "brochure",
        "title":  "5 Envoke Event Management brochure 07",
        "categoryLabel":  "Brochure"
    },
    {
        "id":  "p-110",
        "tools":  [
                      "Adobe InDesign",
                      "Adobe Illustrator",
                      "Brochure"
                  ],
        "desc":  "Brochure creative designed in Adobe Creative Suite.",
        "image":  "assets/images/brochures/01/6_Envoke Event Management brochure 07.jpg",
        "category":  "brochure",
        "title":  "6 Envoke Event Management brochure 07",
        "categoryLabel":  "Brochure"
    },
    {
        "id":  "p-111",
        "tools":  [
                      "Adobe InDesign",
                      "Adobe Illustrator",
                      "Brochure"
                  ],
        "desc":  "Brochure creative designed in Adobe Creative Suite.",
        "image":  "assets/images/brochures/02/1_finergy b1.jpg",
        "category":  "brochure",
        "title":  "1 finergy b1",
        "categoryLabel":  "Brochure"
    },
    {
        "id":  "p-112",
        "tools":  [
                      "Adobe InDesign",
                      "Adobe Illustrator",
                      "Brochure"
                  ],
        "desc":  "Brochure creative designed in Adobe Creative Suite.",
        "image":  "assets/images/brochures/02/2_finergy b1.jpg",
        "category":  "brochure",
        "title":  "2 finergy b1",
        "categoryLabel":  "Brochure"
    },
    {
        "id":  "p-113",
        "tools":  [
                      "Adobe InDesign",
                      "Adobe Illustrator",
                      "Brochure"
                  ],
        "desc":  "Brochure creative designed in Adobe Creative Suite.",
        "image":  "assets/images/brochures/02/3_finergy b1.jpg",
        "category":  "brochure",
        "title":  "3 finergy b1",
        "categoryLabel":  "Brochure"
    },
    {
        "id":  "p-114",
        "tools":  [
                      "Adobe InDesign",
                      "Adobe Illustrator",
                      "Brochure"
                  ],
        "desc":  "Brochure creative designed in Adobe Creative Suite.",
        "image":  "assets/images/brochures/02/4_finergy b1.jpg",
        "category":  "brochure",
        "title":  "4 finergy b1",
        "categoryLabel":  "Brochure"
    },
    {
        "id":  "p-115",
        "tools":  [
                      "Adobe InDesign",
                      "Adobe Illustrator",
                      "Brochure"
                  ],
        "desc":  "Brochure creative designed in Adobe Creative Suite.",
        "image":  "assets/images/brochures/02/5_finergy b1.jpg",
        "category":  "brochure",
        "title":  "5 finergy b1",
        "categoryLabel":  "Brochure"
    },
    {
        "id":  "p-116",
        "tools":  [
                      "Adobe InDesign",
                      "Adobe Illustrator",
                      "Brochure"
                  ],
        "desc":  "Brochure creative designed in Adobe Creative Suite.",
        "image":  "assets/images/brochures/03/1_FINERGY FUTURE POWER Brouchure 04.jpg",
        "category":  "brochure",
        "title":  "1 FINERGY FUTURE POWER Brouchure 04",
        "categoryLabel":  "Brochure"
    },
    {
        "id":  "p-117",
        "tools":  [
                      "Adobe InDesign",
                      "Adobe Illustrator",
                      "Brochure"
                  ],
        "desc":  "Brochure creative designed in Adobe Creative Suite.",
        "image":  "assets/images/brochures/03/2_FINERGY FUTURE POWER Brouchure 04.jpg",
        "category":  "brochure",
        "title":  "2 FINERGY FUTURE POWER Brouchure 04",
        "categoryLabel":  "Brochure"
    },
    {
        "id":  "p-118",
        "tools":  [
                      "Adobe InDesign",
                      "Adobe Illustrator",
                      "Brochure"
                  ],
        "desc":  "Brochure creative designed in Adobe Creative Suite.",
        "image":  "assets/images/brochures/03/3_FINERGY FUTURE POWER Brouchure 04.jpg",
        "category":  "brochure",
        "title":  "3 FINERGY FUTURE POWER Brouchure 04",
        "categoryLabel":  "Brochure"
    },
    {
        "id":  "p-119",
        "tools":  [
                      "Adobe InDesign",
                      "Adobe Illustrator",
                      "Brochure"
                  ],
        "desc":  "Brochure creative designed in Adobe Creative Suite.",
        "image":  "assets/images/brochures/03/4_FINERGY FUTURE POWER Brouchure 04.jpg",
        "category":  "brochure",
        "title":  "4 FINERGY FUTURE POWER Brouchure 04",
        "categoryLabel":  "Brochure"
    },
    {
        "id":  "p-120",
        "tools":  [
                      "Adobe InDesign",
                      "Adobe Illustrator",
                      "Brochure"
                  ],
        "desc":  "Brochure creative designed in Adobe Creative Suite.",
        "image":  "assets/images/brochures/03/5_FINERGY FUTURE POWER Brouchure 04.jpg",
        "category":  "brochure",
        "title":  "5 FINERGY FUTURE POWER Brouchure 04",
        "categoryLabel":  "Brochure"
    },
    {
        "id":  "p-121",
        "tools":  [
                      "Adobe InDesign",
                      "Adobe Illustrator",
                      "Brochure"
                  ],
        "desc":  "Brochure creative designed in Adobe Creative Suite.",
        "image":  "assets/images/brochures/03/6_FINERGY FUTURE POWER Brouchure 04.jpg",
        "category":  "brochure",
        "title":  "6 FINERGY FUTURE POWER Brouchure 04",
        "categoryLabel":  "Brochure"
    },
    {
        "id":  "p-122",
        "tools":  [
                      "Adobe InDesign",
                      "Adobe Illustrator",
                      "Brochure"
                  ],
        "desc":  "Brochure creative designed in Adobe Creative Suite.",
        "image":  "assets/images/brochures/03/7_FINERGY FUTURE POWER Brouchure 04.jpg",
        "category":  "brochure",
        "title":  "7 FINERGY FUTURE POWER Brouchure 04",
        "categoryLabel":  "Brochure"
    },
    {
        "id":  "p-123",
        "tools":  [
                      "Adobe InDesign",
                      "Adobe Illustrator",
                      "Brochure"
                  ],
        "desc":  "Brochure creative designed in Adobe Creative Suite.",
        "image":  "assets/images/brochures/03/8_FINERGY FUTURE POWER Brouchure 04.jpg",
        "category":  "brochure",
        "title":  "8 FINERGY FUTURE POWER Brouchure 04",
        "categoryLabel":  "Brochure"
    },
    {
        "id":  "p-124",
        "tools":  [
                      "Adobe InDesign",
                      "Adobe Illustrator",
                      "Brochure"
                  ],
        "desc":  "Brochure creative designed in Adobe Creative Suite.",
        "image":  "assets/images/brochures/03/9_FINERGY FUTURE POWER Brouchure 04.jpg",
        "category":  "brochure",
        "title":  "9 FINERGY FUTURE POWER Brouchure 04",
        "categoryLabel":  "Brochure"
    },
    {
        "id":  "p-125",
        "tools":  [
                      "Adobe InDesign",
                      "Adobe Illustrator",
                      "Brochure"
                  ],
        "desc":  "Brochure creative designed in Adobe Creative Suite.",
        "image":  "assets/images/brochures/04/FINERGY FUTURE POWER Brouchure 03-1.jpg",
        "category":  "brochure",
        "title":  "FINERGY FUTURE POWER Brouchure 03 1",
        "categoryLabel":  "Brochure"
    },
    {
        "id":  "p-126",
        "tools":  [
                      "Adobe InDesign",
                      "Adobe Illustrator",
                      "Brochure"
                  ],
        "desc":  "Brochure creative designed in Adobe Creative Suite.",
        "image":  "assets/images/brochures/04/FINERGY FUTURE POWER Brouchure 03-2.jpg",
        "category":  "brochure",
        "title":  "FINERGY FUTURE POWER Brouchure 03 2",
        "categoryLabel":  "Brochure"
    },
    {
        "id":  "p-127",
        "tools":  [
                      "Adobe InDesign",
                      "Adobe Illustrator",
                      "Brochure"
                  ],
        "desc":  "Brochure creative designed in Adobe Creative Suite.",
        "image":  "assets/images/brochures/04/FINERGY FUTURE POWER Brouchure 03-3.jpg",
        "category":  "brochure",
        "title":  "FINERGY FUTURE POWER Brouchure 03 3",
        "categoryLabel":  "Brochure"
    },
    {
        "id":  "p-128",
        "tools":  [
                      "Adobe InDesign",
                      "Adobe Illustrator",
                      "Brochure"
                  ],
        "desc":  "Brochure creative designed in Adobe Creative Suite.",
        "image":  "assets/images/brochures/05/Finergy Future Power 01.jpg",
        "category":  "brochure",
        "title":  "Finergy Future Power 01",
        "categoryLabel":  "Brochure"
    },
    {
        "id":  "p-129",
        "tools":  [
                      "Adobe InDesign",
                      "Adobe Illustrator",
                      "Brochure"
                  ],
        "desc":  "Brochure creative designed in Adobe Creative Suite.",
        "image":  "assets/images/brochures/05/Finergy Future Power 02.jpg",
        "category":  "brochure",
        "title":  "Finergy Future Power 02",
        "categoryLabel":  "Brochure"
    },
    {
        "id":  "p-130",
        "tools":  [
                      "Adobe InDesign",
                      "Adobe Illustrator",
                      "Brochure"
                  ],
        "desc":  "Brochure creative designed in Adobe Creative Suite.",
        "image":  "assets/images/brochures/05/Finergy Future Power 06.png",
        "category":  "brochure",
        "title":  "Finergy Future Power 06",
        "categoryLabel":  "Brochure"
    },
    {
        "id":  "p-131",
        "tools":  [
                      "Adobe InDesign",
                      "Adobe Illustrator",
                      "Brochure"
                  ],
        "desc":  "Brochure creative designed in Adobe Creative Suite.",
        "image":  "assets/images/brochures/05/Finergy Future Power 09.jpg",
        "category":  "brochure",
        "title":  "Finergy Future Power 09",
        "categoryLabel":  "Brochure"
    },
    {
        "id":  "p-132",
        "tools":  [
                      "Adobe InDesign",
                      "Adobe Illustrator",
                      "Brochure"
                  ],
        "desc":  "Brochure creative designed in Adobe Creative Suite.",
        "image":  "assets/images/brochures/06/ui 01 new.jpg",
        "category":  "brochure",
        "title":  "ui 01 new",
        "categoryLabel":  "Brochure"
    },
    {
        "id":  "p-133",
        "tools":  [
                      "Adobe InDesign",
                      "Adobe Illustrator",
                      "Brochure"
                  ],
        "desc":  "Brochure creative designed in Adobe Creative Suite.",
        "image":  "assets/images/brochures/06/ui 02.jpg",
        "category":  "brochure",
        "title":  "ui 02",
        "categoryLabel":  "Brochure"
    },
    {
        "id":  "p-134",
        "tools":  [
                      "Adobe InDesign",
                      "Adobe Illustrator",
                      "Brochure"
                  ],
        "desc":  "Brochure creative designed in Adobe Creative Suite.",
        "image":  "assets/images/brochures/06/ui 04 new.jpg",
        "category":  "brochure",
        "title":  "ui 04 new",
        "categoryLabel":  "Brochure"
    },
    {
        "id":  "p-135",
        "tools":  [
                      "Adobe InDesign",
                      "Adobe Illustrator",
                      "Brochure"
                  ],
        "desc":  "Brochure creative designed in Adobe Creative Suite.",
        "image":  "assets/images/brochures/06/ui03.jpg",
        "category":  "brochure",
        "title":  "ui03",
        "categoryLabel":  "Brochure"
    },
    {
        "id":  "p-136",
        "tools":  [
                      "Adobe Photoshop",
                      "Ad Creative",
                      "Banner"
                  ],
        "desc":  "Banner creative designed in Adobe Creative Suite.",
        "image":  "assets/images/banner/bluemodern,hello summer Banner Landscape.jpg",
        "category":  "banner",
        "title":  "bluemodern,hello summer Banner Landscape",
        "categoryLabel":  "Banner"
    },
    {
        "id":  "p-137",
        "tools":  [
                      "Adobe Photoshop",
                      "Ad Creative",
                      "Banner"
                  ],
        "desc":  "Banner creative designed in Adobe Creative Suite.",
        "image":  "assets/images/banner/Feminine Brown, Pink and Black Work Online In Style Banner.jpg",
        "category":  "banner",
        "title":  "Feminine Brown, Pink and Black Work Online In Style Banner",
        "categoryLabel":  "Banner"
    },
    {
        "id":  "p-138",
        "tools":  [
                      "Adobe Photoshop",
                      "Ad Creative",
                      "Banner"
                  ],
        "desc":  "Banner creative designed in Adobe Creative Suite.",
        "image":  "assets/images/banner/We want your feedback, satisfaction rating design with colorful emoticons (Banner (Landscape)).jpg",
        "category":  "banner",
        "title":  "We want your feedback, satisfaction rating design with colorful emoticons (Banner (Landscape))",
        "categoryLabel":  "Banner"
    },
    {
        "id":  "p-139",
        "tools":  [
                      "Adobe Photoshop",
                      "Ad Creative",
                      "Banner"
                  ],
        "desc":  "Banner creative designed in Adobe Creative Suite.",
        "image":  "assets/images/banner/White Minimalist Furniture Banner.jpg",
        "category":  "banner",
        "title":  "White Minimalist Furniture Banner",
        "categoryLabel":  "Banner"
    }
];

  // ==================== 3. GALLERY RENDERING & FILTERING ====================
  const galleryGrid = document.getElementById('adobe-gallery-grid');
  const filterBtns = document.querySelectorAll('#adobe-filters .filter-btn');
  const loadedCountEl = document.getElementById('loaded-post-count');

  let activeFilter = 'all';
  let currentVisiblePosts = [];
  let currentLightboxIdx = 0;

  function renderGallery() {
    if (!galleryGrid) return;
    currentVisiblePosts = POSTS.filter((p) => activeFilter === 'all' || p.category === activeFilter);
    if (loadedCountEl) {
      loadedCountEl.textContent = currentVisiblePosts.length;
    }

    galleryGrid.innerHTML = '';

    currentVisiblePosts.forEach((post, idx) => {
      const card = document.createElement('div');
      card.className = 'adobe-post-card';
      const slotLabel = '#' + String(idx + 1).padStart(2, '0');

      const badges = document.createElement('div');
      badges.className = 'adobe-post-top-badges';
      badges.innerHTML = '<span class="adobe-slot-num">' + slotLabel + '</span><span class="adobe-cat-badge">' + post.categoryLabel + '</span>';

      const img = document.createElement('img');
      img.src = encodeURI(post.image);
      img.alt = post.title;
      img.loading = 'lazy';

      const overlay = document.createElement('div');
      overlay.className = 'adobe-post-overlay';
      const h4 = document.createElement('h4');
      h4.textContent = post.title;
      const span = document.createElement('span');
      span.innerHTML = '<i class="fa-solid fa-expand"></i> View Full Size';
      overlay.appendChild(h4);
      overlay.appendChild(span);

      card.appendChild(badges);
      card.appendChild(img);
      card.appendChild(overlay);
      card.addEventListener('click', () => openLightbox(idx));
      galleryGrid.appendChild(card);
    });
  }

  // ==================== 4. LIGHTBOX MODAL ====================
  const lightbox = document.getElementById('adobe-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCategory = document.getElementById('lightbox-category');
  const lightboxIndex = document.getElementById('lightbox-index');
  const lightboxDesc = document.getElementById('lightbox-desc');
  const lightboxTools = document.getElementById('lightbox-tools');
  const lightboxCloseBtn = document.getElementById('lightbox-close-btn');
  const lightboxPrevBtn = document.getElementById('lightbox-prev-btn');
  const lightboxNextBtn = document.getElementById('lightbox-next-btn');

  function updateLightboxContent() {
    const post = currentVisiblePosts[currentLightboxIdx];
    if (!post) return;
    lightboxImg.src = encodeURI(post.image);
    lightboxImg.alt = post.title;
    lightboxTitle.textContent = post.title;
    lightboxCategory.textContent = post.categoryLabel;
    lightboxIndex.textContent = '#' + String(currentLightboxIdx + 1).padStart(2, '0') + ' / ' + currentVisiblePosts.length;
    lightboxDesc.textContent = post.desc;
    lightboxTools.innerHTML = (post.tools || []).map((t) => '<span>' + t + '</span>').join('');
  }

  function openLightbox(idx) {
    if (!lightbox || !currentVisiblePosts.length) return;
    currentLightboxIdx = idx;
    updateLightboxContent();
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (lightboxCloseBtn) lightboxCloseBtn.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  if (lightboxPrevBtn) {
    lightboxPrevBtn.addEventListener('click', () => {
      currentLightboxIdx = (currentLightboxIdx - 1 + currentVisiblePosts.length) % currentVisiblePosts.length;
      updateLightboxContent();
    });
  }
  if (lightboxNextBtn) {
    lightboxNextBtn.addEventListener('click', () => {
      currentLightboxIdx = (currentLightboxIdx + 1) % currentVisiblePosts.length;
      updateLightboxContent();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') {
      currentLightboxIdx = (currentLightboxIdx - 1 + currentVisiblePosts.length) % currentVisiblePosts.length;
      updateLightboxContent();
    }
    if (e.key === 'ArrowRight') {
      currentLightboxIdx = (currentLightboxIdx + 1) % currentVisiblePosts.length;
      updateLightboxContent();
    }
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.getAttribute('data-filter') || 'all';
      renderGallery();
    });
  });

  renderGallery();
});