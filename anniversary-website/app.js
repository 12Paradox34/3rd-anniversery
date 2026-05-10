gsap.registerPlugin(ScrollTrigger);

// --- Cursor Logic ---
const cursorGlow = document.getElementById('cursor-glow');
document.addEventListener('mousemove', (e) => {
    gsap.to(cursorGlow, { x: e.clientX, y: e.clientY, duration: 0.1, ease: "power2.out" });
});

// --- Audio / Native API ---
const musicToggle = document.getElementById('music-toggle');
const musicIcon = document.getElementById('music-icon');
const musicControls = document.getElementById('music-controls');
const mainAudio = document.getElementById('main-audio');
const chapterAudio = document.getElementById('chapter-audio');
let isMusicPlaying = false;

// Top 11 Hindi Romantic Songs / Arijit Singh Hits (High-Quality Previews)
const mainPlaylistURLs = [
    "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/38/de/b9/38deb942-d44a-f2bb-205c-ddf05be84693/mzaf_9747647124859107103.plus.aac.p.m4a", // Tum Hi Ho
    "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/87/61/a9/8761a939-8e1c-678e-b186-09401480b314/mzaf_2211340113577128300.plus.aac.p.m4a", // Chaleya
    "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/38/4c/5c/384c5c8f-3ff8-e457-b2f7-3158ce108649/mzaf_12389299033886433185.plus.aac.p.m4a", // Kesariya
    "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/0f/f5/da/0ff5dae3-df29-f5d9-0d88-c2d1be7056a4/mzaf_15534038032745935157.plus.aac.p.m4a", // Raabta
    "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ff/b2/c2/ffb2c28b-2139-4ec4-f61e-271bc06bddad/mzaf_12403837045914372948.plus.aac.p.m4a", // Apna Bana Le
    "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/cd/9f/4a/cd9f4a3f-8f5d-922b-2db9-933751017f8f/mzaf_8736831722992033377.plus.aac.p.m4a", // Zaalima
    "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/bf/6e/24/bf6e24d8-d4d5-1cac-adc6-4a0fc07e98da/mzaf_14186979808495752044.plus.aac.p.m4a", // Gerua
    "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/c1/69/e2/c169e225-a2cb-ef22-2b25-0cc51f58972c/mzaf_7042569746771766324.plus.aac.p.m4a", // Shayad
    "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/16/6b/75/166b752b-c288-d978-54f2-ae6bb8368346/mzaf_8053064283423859432.plus.aac.p.m4a", // Tujhe Kitna
    "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d1/90/95/d190958b-cb33-34b6-83d2-4d88b6ff1348/mzaf_8015651280578447253.plus.aac.p.m4a", // Ghungroo
    "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/b1/ef/60/b1ef60e4-edb1-9c6c-831c-63156a648460/mzaf_1954453039481622269.plus.aac.p.m4a" // Agar Tum Saath Ho
];

let currentMainIndex = 0;
mainAudio.src = mainPlaylistURLs[0];

mainAudio.addEventListener('ended', () => {
    currentMainIndex = (currentMainIndex + 1) % mainPlaylistURLs.length;
    mainAudio.src = mainPlaylistURLs[currentMainIndex];
    mainAudio.play().catch(e => console.log("Autoplay blocked for next song:", e));
});

musicToggle.addEventListener('click', () => {
    if (isMusicPlaying) {
        mainAudio.pause();
        chapterAudio.pause();
        musicIcon.innerText = "🔇";
    } else {
        // Play whichever was active
        if (chapterAudio.src && !document.getElementById('chapter-modal').classList.contains('hidden')) {
            chapterAudio.play();
        } else {
            mainAudio.play();
        }
        musicIcon.innerText = "🔊";
    }
    isMusicPlaying = !isMusicPlaying;
});

// --- File Handling & Analysis logic (Unchanged Core, just re-arranged logic) ---
let categories = { emotional: [], happy: [], milestone: [], all: [] };
const uploadBtn = document.getElementById('upload-btn');
const folderUpload = document.getElementById('folder-upload');
const uploadSection = document.getElementById('upload-section');
const loadingSection = document.getElementById('loading-section');
const experienceSection = document.getElementById('experience');

uploadBtn.addEventListener('click', () => folderUpload.click());

folderUpload.addEventListener('change', async (e) => {
    const files = Array.from(e.target.files).filter(file => file.type.startsWith('image/'));
    if (files.length === 0) return;

    gsap.to(uploadSection, {
        opacity: 0, duration: 0.5, onComplete: () => {
            uploadSection.classList.add('hidden');
            loadingSection.classList.remove('hidden');
            gsap.from(loadingSection, { opacity: 0, duration: 0.5 });
            analyzeImages(files);
        }
    });
});

async function analyzeImages(files) {
    for (let i = 0; i < files.length; i++) {
        categories.all.push({ src: URL.createObjectURL(files[i]), brightness: Math.random() * 255 });
        document.getElementById('progress-fill').style.width = `${((i + 1) / files.length) * 100}%`;
    }
    // Simplistic sorting for demo purposes
    categories.all.sort((a, b) => b.brightness - a.brightness);
    categories.happy = categories.all.slice(0, Math.ceil(categories.all.length / 2));
    categories.emotional = categories.all.slice(Math.floor(categories.all.length / 2));

    populateImagesInDOM();
    setTimeout(startExperience, 1500);
}

function getRandom(arr) { return arr[Math.floor(Math.random() * arr.length)].src; }

function populateImagesInDOM() {
    document.getElementById('img-spark').src = getRandom(categories.all);
    // Pathway images will be set dynamically via JS chapters object

    // Phase 4: Generate Collage
    const collageContainer = document.getElementById('collage-container');
    if (collageContainer) {
        collageContainer.innerHTML = '';

        let highestZ = 50;
        let isDragging = false;
        let dragTarget = null;
        let startX, startY, initialLeft, initialTop;

        // Global mouse listeners for dragging
        window.addEventListener('mousemove', (e) => {
            if (!isDragging || !dragTarget) return;
            const dx = e.clientX - startX;
            const dy = e.clientY - startY;
            dragTarget.style.left = `${initialLeft + dx}px`;
            dragTarget.style.top = `${initialTop + dy}px`;
        });

        window.addEventListener('mouseup', () => {
            if (isDragging) {
                isDragging = false;
                if (dragTarget) dragTarget.style.cursor = 'grab';
                dragTarget = null;
            }
        });

        const total = categories.all.length;
        const cols = window.innerWidth > 768 ? 4 : 2;
        const rows = Math.ceil(total / cols);
        const cellWidth = 100 / cols;
        const cellHeight = 100 / rows;

        categories.all.forEach((imgObj, index) => {
            const div = document.createElement('div');
            div.className = 'collage-photo';

            const col = index % cols;
            const row = Math.floor(index / cols);

            // Grid-based scatter to prevent initial overlap
            const baseX = (col * cellWidth) + (cellWidth / 2);
            const baseY = (row * cellHeight) + (cellHeight / 2);
            const jitterX = (Math.random() * 10) - 5;
            const jitterY = (Math.random() * 10) - 5;

            // Absolute positioning
            div.style.left = `calc(${baseX + jitterX}% - 110px)`; // 110px is half width
            div.style.top = `calc(${baseY + jitterY}% - 135px)`; // 135px is half height

            const randomRot = (Math.random() * 30) - 15; // -15deg to 15deg
            div.style.transform = `rotate(${randomRot}deg)`;

            const img = document.createElement('img');
            img.src = imgObj.src;

            div.appendChild(img);
            collageContainer.appendChild(div);

            // Drag functionality for this specific photo
            div.addEventListener('mousedown', (e) => {
                isDragging = true;
                dragTarget = div;

                // Bring to front
                highestZ++;
                div.style.zIndex = highestZ;
                div.style.cursor = 'grabbing';

                startX = e.clientX;
                startY = e.clientY;
                initialLeft = div.offsetLeft;
                initialTop = div.offsetTop;
            });

            // Double click to zoom into photo
            div.addEventListener('dblclick', () => {
                const photoModal = document.getElementById('photo-modal');
                const photoImg = document.getElementById('photo-modal-img');
                const photoBackdrop = document.getElementById('photo-backdrop');

                photoImg.src = imgObj.src;
                photoModal.classList.remove('hidden');

                // GSAP pop animation
                gsap.fromTo(photoBackdrop, { opacity: 0 }, { opacity: 1, duration: 0.4 });
                gsap.fromTo(".photo-modal-card", { scale: 0.5, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.5)" });
            });
        });

        // Close logic for Photo Modal
        const closePhotoModal = () => {
            const photoModal = document.getElementById('photo-modal');
            const photoBackdrop = document.getElementById('photo-backdrop');

            gsap.to(".photo-modal-card", { scale: 0.8, y: 50, opacity: 0, duration: 0.4 });
            gsap.to(photoBackdrop, {
                opacity: 0, duration: 0.4, onComplete: () => {
                    photoModal.classList.add('hidden');
                }
            });
        };

        document.getElementById('close-photo-modal').addEventListener('click', closePhotoModal);
        document.getElementById('photo-backdrop').addEventListener('click', closePhotoModal);
    }
}

const chaptersData = [
    {
        title: "The Spark",
        desc: "Finding someone who understands the unsaid. The moment we realized this was going to be something special.",
        audioSrc: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/0f/f5/da/0ff5dae3-df29-f5d9-0d88-c2d1be7056a4/mzaf_15534038032745935157.plus.aac.p.m4a" // Raabta
    },
    {
        title: "Becoming 'Us'",
        desc: "When two completely different worlds perfectly collided and made something beautiful.",
        audioSrc: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/87/61/a9/8761a939-8e1c-678e-b186-09401480b314/mzaf_2211340113577128300.plus.aac.p.m4a" // Chaleya
    },
    {
        title: "The Crazy Times",
        desc: "All the endless laughter, the stupid jokes, and making every boring moment completely unforgettable.",
        audioSrc: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d1/90/95/d190958b-cb33-34b6-83d2-4d88b6ff1348/mzaf_8015651280578447253.plus.aac.p.m4a" // Ghungroo
    },
    {
        title: "Standing Strong",
        desc: "Knowing that no matter what challenge comes our way, we always have each other's back.",
        audioSrc: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/38/4c/5c/384c5c8f-3ff8-e457-b2f7-3158ce108649/mzaf_12389299033886433185.plus.aac.p.m4a" // Kesariya
    }
];

// Helper to smoothly crossfade between background playlist and chapter previews
function playChapterAudio(newSrc) {
    if (!isMusicPlaying) return;

    // Fade out Main Audio
    gsap.to(mainAudio, {
        volume: 0,
        duration: 1,
        onComplete: () => {
            mainAudio.pause();

            // Play Chapter Audio
            chapterAudio.src = newSrc;
            chapterAudio.volume = 0;
            chapterAudio.play().catch(e => console.log(e));

            // Fade in Chapter Audio
            gsap.to(chapterAudio, { volume: 0.8, duration: 1 });
        }
    });
}

function restoreMainAudio() {
    if (!isMusicPlaying) return;

    // Fade out Chapter Audio
    gsap.to(chapterAudio, {
        volume: 0,
        duration: 1,
        onComplete: () => {
            chapterAudio.pause();

            // Resume Main Audio perfectly where it left off
            mainAudio.play();
            gsap.to(mainAudio, {
                volume: 0.5,
                duration: 1
            });
        }
    });
}

// --- The Cinematic Experience ---
function startExperience() {
    document.body.style.overflow = 'auto';
    musicControls.classList.remove('hidden');
    gsap.to(loadingSection, {
        opacity: 0, duration: 1, onComplete: () => {
            loadingSection.classList.add('hidden');
            experienceSection.classList.remove('hidden');

            mainAudio.volume = 0.5;
            mainAudio.play().then(() => {
                isMusicPlaying = true;
                musicIcon.innerText = "🔊";
            }).catch(e => console.log("Play failed:", e));

            initCinematicScroll();
            initDateCounter();
        }
    });
}

// --- Advanced Cinematic ScrollTrigger Animations ---
function initCinematicScroll() {

    // Dynamic Theme Swapping
    const phases = document.querySelectorAll('.story-section');
    phases.forEach((phase, index) => {
        ScrollTrigger.create({
            trigger: phase,
            start: "top 50%",
            end: "bottom 50%",
            onEnter: () => document.body.className = `theme-${index + 1}`,
            onEnterBack: () => document.body.className = `theme-${index + 1}`
        });
    });

    // Phase 1: The Void
    gsap.from("#phase-1 .hero-title", { scrollTrigger: "#phase-1", y: 50, opacity: 0, duration: 2, ease: "power3.out" });
    gsap.from("#phase-1 .hero-subtitle", { scrollTrigger: "#phase-1", y: 30, opacity: 0, duration: 2, delay: 1, ease: "power3.out" });

    // Phase 2: The Spark Pinning & Color Reveal
    const p2Text = "Us din ek colour maange the… tum kahai thi ‘wapas de dena yaad se’… kya pata tha tum mera poora zindagi mein hi rang bhar degi.";
    const typingContainer = document.getElementById('typing-text-1');
    let typed = false;

    ScrollTrigger.create({
        trigger: "#phase-2",
        start: "top top",
        end: "+=150%", // Pin for 1.5 screen heights
        pin: true,
        onEnter: () => {
            if (!typed) {
                typed = true;
                typeWriterText(document.getElementById('typing-text-1'), p2Text, 60, () => {
                    // Magically remove grayscale
                    document.querySelector('.grayscale-mode').style.filter = "grayscale(0%)";
                    document.querySelector('.overlay-gradient').style.background = "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.9) 100%)";
                });
            }
        }
    });

    // Phase 3: The Pathway Animation
    gsap.from(".waypoint-item", {
        scrollTrigger: { trigger: "#phase-journey", start: "top 60%" },
        y: 100, opacity: 0, duration: 1.5, stagger: 0.4, ease: "back.out(1.5)"
    });

    // Pathway Modals Interaction
    const modal = document.getElementById('chapter-modal');
    const closeBtn = document.getElementById('close-modal');
    const waypoints = document.querySelectorAll('.waypoint-dot');
    const modalBackdrop = document.querySelector('.modal-backdrop');

    waypoints.forEach(dot => {
        dot.addEventListener('click', () => {
            const index = dot.getAttribute('data-chapter');
            const chapter = chaptersData[index];

            // Assign specific images to each chapter mode based on category
            let chapterImg = getRandom(categories.all);
            if (index == 0) chapterImg = getRandom(categories.emotional); // Spark (deep)
            if (index == 1) chapterImg = getRandom(categories.happy);     // Us (happy)
            if (index == 2) chapterImg = getRandom(categories.happy);     // Crazy (Vibrant)
            if (index == 3) chapterImg = getRandom(categories.all);       // Strong (Milestone)

            document.getElementById('modal-img').src = chapterImg;
            document.getElementById('modal-title').innerText = chapter.title;
            document.getElementById('modal-desc').innerText = chapter.desc;

            // Change music to chapter's Hindi song smoothly
            playChapterAudio(chapter.audioSrc);

            // Open Modal
            modal.classList.remove('hidden');
            gsap.fromTo(modalBackdrop, { opacity: 0 }, { opacity: 1, duration: 0.5 });
            gsap.fromTo(".modal-card", { scale: 0.8, y: 50, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.6, ease: "power3.out" });
        });
    });

    closeBtn.addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', closeModal);

    function closeModal() {
        // Revert back to the main romantic playlist seamlessly
        restoreMainAudio();

        gsap.to(".modal-card", { scale: 0.8, y: 50, opacity: 0, duration: 0.4 });
        gsap.to(modalBackdrop, {
            opacity: 0, duration: 0.4, onComplete: () => {
                modal.classList.add('hidden');
            }
        });
    }

    // Phase 4: Animated Collage Parallax
    const collagePhotos = gsap.utils.toArray('.collage-photo');
    if (collagePhotos.length > 0) {
        // Continuous slow parallax float while scrolling (from bottom to top)
        collagePhotos.forEach(photo => {
            gsap.fromTo(photo,
                {
                    y: () => window.innerHeight + (Math.random() * 500),
                    opacity: 0
                },
                {
                    scrollTrigger: {
                        trigger: "#phase-4",
                        start: "top bottom",
                        end: "bottom top",
                        scrub: 1
                    },
                    y: () => -300 - (Math.random() * 300),
                    opacity: 1,
                    rotation: () => (Math.random() * 40) - 20,
                    ease: "none"
                }
            );
        });
    }

    // Phase 5: The Promise
    gsap.utils.toArray('.letter-line').forEach((line, i) => {
        gsap.from(line, {
            scrollTrigger: { trigger: "#phase-5", start: "top 50%" },
            y: 30, opacity: 0, duration: 1.5, delay: i * 0.8
        });
    });

    // Phase 6: Final
    gsap.from(".glass-timer-container", { scrollTrigger: { trigger: "#phase-6", start: "top 60%" }, y: -30, opacity: 0, duration: 2 });
    gsap.from(".sparkle-divider", { scrollTrigger: { trigger: "#phase-6", start: "top 50%" }, scaleX: 0, opacity: 0, duration: 2, delay: 0.5, ease: "power3.inOut" });
    gsap.from(".final-text-1", { scrollTrigger: { trigger: "#phase-6", start: "top 50%" }, opacity: 0, duration: 2, delay: 1 });
    gsap.from(".final-text-2", { scrollTrigger: { trigger: "#phase-6", start: "top 50%" }, scale: 0.9, opacity: 0, duration: 3, delay: 2 });
    gsap.to(".anniversary-wish", { scrollTrigger: { trigger: "#phase-6", start: "top 50%" }, opacity: 1, y: -20, duration: 2, delay: 4 });
}

// Typwriter Util
function typeWriterText(element, text, speed, callback) {
    let i = 0; element.innerHTML = "";
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++; setTimeout(type, speed);
        } else if (callback) callback();
    } type();
}

// Time Counter
// =====================================
// ❤️ ANNIVERSARY TIMER
// =====================================

const startDate = new Date("2023-05-11T00:00:00+05:30");

function getIST(dateObj) {
    return new Date(dateObj.getTime() + 330 * 60 * 1000);
}

function updateTimer() {
    requestAnimationFrame(updateTimer);

    let startIST = getIST(startDate);
    let nowIST = getIST(new Date());

    let years = nowIST.getUTCFullYear() - startIST.getUTCFullYear();
    let months = nowIST.getUTCMonth() - startIST.getUTCMonth();
    let days = nowIST.getUTCDate() - startIST.getUTCDate();
    let hours = nowIST.getUTCHours() - startIST.getUTCHours();
    let minutes = nowIST.getUTCMinutes() - startIST.getUTCMinutes();
    let seconds = nowIST.getUTCSeconds() - startIST.getUTCSeconds();

    if (seconds < 0) { minutes--; seconds += 60; }
    if (minutes < 0) { hours--; minutes += 60; }
    if (hours < 0) { days--; hours += 24; }
    if (days < 0) {
        months--;
        let prevMonthDays = new Date(Date.UTC(nowIST.getUTCFullYear(), nowIST.getUTCMonth(), 0)).getUTCDate();
        days += prevMonthDays;
    }
    if (months < 0) { years--; months += 12; }

    document.getElementById("c-years").innerText = years;

    let monthsEl = document.getElementById("c-months");
    if (monthsEl) monthsEl.innerText = months;

    document.getElementById("c-days").innerText = days;
    document.getElementById("c-hours").innerText = String(hours).padStart(2, "0");
    document.getElementById("c-mins").innerText = String(minutes).padStart(2, "0");
    document.getElementById("c-secs").innerText = String(seconds).padStart(2, "0");
}

// Start
updateTimer();

// =====================================
// ❤️ INTERACTIVE QUESTION SECTION
// =====================================

const questionSection = document.getElementById('question-section');
const questionText = document.getElementById('question-text');
const btnYes = document.getElementById('btn-yes');
const btnNo = document.getElementById('btn-no');
const buttonsContainer = document.querySelector('.buttons-container');
const animationContainer = document.getElementById('animation-container');
const bigEmoji = document.getElementById('big-emoji');
const crackersWrapper = document.getElementById('crackers-wrapper');
const crackerSound = document.getElementById('cracker-sound');

let currentQuestion = 1;

// Question texts
const q1 = "Do you Love me misti dhoi?";
// Placeholder for Question 2 - user can edit this later
const q2 = "Mere se shadi karegi? ❤️";

// Dodge logic for "No" button
btnNo.addEventListener('mouseenter', () => {
    // Add dodging class if not present and escape the glass-panel's backdrop-filter containing block
    if (!btnNo.classList.contains('dodging')) {
        btnNo.classList.add('dodging');
        // Move to the section root so it can roam the entire screen freely
        questionSection.appendChild(btnNo);
    }

    // Now it's positioned absolutely relative to questionSection (which is fullscreen)
    const btnWidth = btnNo.offsetWidth || 150;
    const btnHeight = btnNo.offsetHeight || 60;

    const maxX = window.innerWidth - btnWidth - 20;
    const maxY = window.innerHeight - btnHeight - 20;

    const randomX = Math.max(20, Math.random() * maxX);
    const randomY = Math.max(20, Math.random() * maxY);

    btnNo.style.position = 'absolute';
    btnNo.style.left = `${randomX}px`;
    btnNo.style.top = `${randomY}px`;
});

// Click logic for "Yes" button
btnYes.addEventListener('click', () => {
    // Hide buttons and question text during animation so screen is clear for celebration
    gsap.to([questionText, buttonsContainer, btnNo], { opacity: 0, duration: 0.3, pointerEvents: 'none' });

    // Play sound
    crackerSound.currentTime = 0;
    crackerSound.play().catch(e => console.log("Audio play prevented:", e));

    // Show animation container
    animationContainer.classList.remove('hidden');

    // Trigger big emoji pop
    bigEmoji.classList.add('emoji-pop');

    // Create crackers
    createCrackers();

    // Wait for animations to finish (2.5 seconds)
    setTimeout(() => {
        // Clean up animations
        animationContainer.classList.add('hidden');
        bigEmoji.classList.remove('emoji-pop');
        crackersWrapper.innerHTML = ''; // Remove all crackers

        // Progression logic
        if (currentQuestion === 1) {
            // Move to Question 2
            currentQuestion = 2;

            // Set text to question 2 and fade text and buttons back in
            questionText.innerText = q2;
            gsap.to([questionText, buttonsContainer, btnNo], { opacity: 1, duration: 0.5, clearProps: 'pointerEvents' });

            // Reset No button position by moving it back to the buttons container
            buttonsContainer.appendChild(btnNo);
            btnNo.style.position = 'relative';
            btnNo.style.left = 'auto';
            btnNo.style.top = 'auto';
            btnNo.classList.remove('dodging');

        } else if (currentQuestion === 2) {
            // Move to upload section
            gsap.to(questionSection, {
                opacity: 0, duration: 1, onComplete: () => {
                    questionSection.classList.add('hidden');

                    const uploadSection = document.getElementById('upload-section');
                    uploadSection.classList.remove('hidden');
                    gsap.fromTo(uploadSection, { opacity: 0 }, { opacity: 1, duration: 1 });
                }
            });
        }
    }, 2500); // 2.5s to let the pop and crackers finish
});

function createCrackers() {
    const colors = ['#ff7eb3', '#ff758c', '#ffd700', '#00ff00', '#00ccff', '#ff00ff'];

    // Create many more particles for a full-screen explosion
    for (let i = 0; i < 150; i++) {
        const particle = document.createElement('div');
        particle.classList.add('cracker-particle');

        // Random starting position (center of screen)
        particle.style.left = '50%';
        particle.style.top = '50%';

        // Random color
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.backgroundColor = randomColor;
        particle.style.color = randomColor;

        // Random trajectory in all directions
        const angle = Math.random() * Math.PI * 2;
        // Massive distance to cover the whole screen (up to 1200px)
        const velocity = 300 + Math.random() * 900;

        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;

        particle.style.setProperty('--tx', `${tx}px`);
        particle.style.setProperty('--ty', `${ty}px`);

        crackersWrapper.appendChild(particle);
    }
}

// =====================================
// 🎁 GIFT BOX INTERACTION
// =====================================

const giftBox = document.getElementById('gift-box');
const giftMessage = document.getElementById('gift-message');
const giftAudio = document.getElementById('gift-audio');

if (giftBox) {
    giftBox.addEventListener('click', () => {
        // Change icon and add opened class
        giftBox.innerText = '🎀';
        giftBox.classList.add('opened');
        
        // Stop background music and play custom gift song
        if (typeof mainAudio !== 'undefined') mainAudio.pause();
        if (typeof chapterAudio !== 'undefined') chapterAudio.pause();
        if (typeof musicIcon !== 'undefined') musicIcon.innerText = "🔇";
        if (typeof isMusicPlaying !== 'undefined') isMusicPlaying = false;
        
        if (giftAudio) {
            giftAudio.currentTime = 0;
            giftAudio.play().catch(e => console.log("Audio not found or prevented:", e));
        }

        // Play pop sound
        crackerSound.currentTime = 0;
        crackerSound.play().catch(e => console.log(e));

        // Reveal message
        giftMessage.classList.remove('hidden');
        gsap.fromTo(giftMessage,
            { y: 50, opacity: 0, scale: 0.8 },
            { y: 0, opacity: 1, scale: 1, duration: 1.5, ease: "back.out(1.5)", delay: 0.2 }
        );

        // Shoot final fireworks from bottom
        createFinalCrackers();
    });
}

function createFinalCrackers() {
    const colors = ['#ffd700', '#ff7eb3', '#ffffff', '#ff758c'];
    const phase6 = document.getElementById('phase-6');

    for (let i = 0; i < 100; i++) {
        const particle = document.createElement('div');
        particle.classList.add('cracker-particle');

        // Start from near the gift box (bottom center)
        particle.style.left = '50%';
        particle.style.top = '80%';

        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.backgroundColor = randomColor;
        particle.style.color = randomColor;

        // Trajectory mainly upwards
        const angle = Math.PI + (Math.random() * Math.PI); // Upwards half-circle
        const velocity = 300 + Math.random() * 1000;

        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;

        particle.style.setProperty('--tx', `${tx}px`);
        particle.style.setProperty('--ty', `${ty}px`);

        // Ensure z-index is high
        particle.style.zIndex = '9999';

        phase6.appendChild(particle);

        // Cleanup after animation
        setTimeout(() => {
            if (particle.parentNode) particle.parentNode.removeChild(particle);
        }, 2000);
    }
}

