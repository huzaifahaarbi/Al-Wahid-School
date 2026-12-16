// =========================================================
// Al Wahid School System Jatoi - Interactive & Admin Script
// =========================================================

document.addEventListener("DOMContentLoaded", () => {
    const ADMIN_PIN = "1234"; // Admin PIN (can be changed anytime)
    const STORAGE_KEY = "alwahid_school_gallery_v1";

    // 1. Dynamic Footer Copyright Year
    const yearEl = document.getElementById("year");
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // 2. Sticky Header Shadow on Scroll
    const header = document.getElementById("header");
    if (header) {
        window.addEventListener("scroll", () => {
            header.classList.toggle("scrolled", window.scrollY > 20);
        });
    }

    // 3. Mobile Navigation Toggle & Auto-Close
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", (e) => {
            e.stopPropagation();
            const isOpen = navLinks.classList.toggle("active");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.textContent = isOpen ? "✕" : "☰";
        });

        navLinks.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.textContent = "☰";
            });
        });

        document.addEventListener("click", (e) => {
            if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
                navLinks.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.textContent = "☰";
            }
        });
    }

    // 4. Pre-select Inquiry Subject on Contact Page via URL (?subject=Admissions)
    const subjectSelect = document.getElementById("subject");
    if (subjectSelect) {
        const params = new URLSearchParams(window.location.search);
        const subjectParam = params.get("subject");
        if (subjectParam) {
            subjectSelect.value = subjectParam;
        }
    }

    // 5. Contact Form Submission + Direct WhatsApp Option
    const contactForm = document.getElementById("contactForm");
    const whatsappBtn = document.getElementById("whatsappBtn");
    const formStatus = document.getElementById("formStatus");

    if (contactForm && formStatus) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const subject = document.getElementById("subject")?.value || "General";
            const message = document.getElementById("message").value.trim();

            if (!name || !email || !message) {
                formStatus.className = "form-status error";
                formStatus.textContent = "Please fill in all required fields before submitting.";
                return;
            }

            formStatus.className = "form-status success";
            formStatus.textContent = `Thank you, ${name}! Your ${subject} message has been recorded. Our school office will contact you shortly at ${email}.`;
            contactForm.reset();
        });
    }

    if (whatsappBtn) {
        whatsappBtn.addEventListener("click", () => {
            const name = document.getElementById("name")?.value.trim() || "Parent/Visitor";
            const phone = document.getElementById("phone")?.value.trim() || "Not provided";
            const subject = document.getElementById("subject")?.value || "General";
            const message = document.getElementById("message")?.value.trim() || "Assalam-o-Alaikum, I would like information about Al Wahid School System Jatoi.";

            const schoolWhatsApp = "923006126777";
            const formattedText =
                `Assalam-o-Alaikum Al Wahid School System,%0A` +
                `*Name:* ${encodeURIComponent(name)}%0A` +
                `*Phone:* ${encodeURIComponent(phone)}%0A` +
                `*Inquiry:* ${encodeURIComponent(subject)}%0A` +
                `*Message:* ${encodeURIComponent(message)}`;

            window.open(`https://wa.me/${schoolWhatsApp}?text=${formattedText}`, "_blank", "noopener");
        });
    }

    // 6. Lightbox / Announcement Modal
    const appModal = document.getElementById("appModal");
    const modalClose = document.getElementById("modalClose");
    const modalImage = document.getElementById("modalImage");
    const modalIcon = document.getElementById("modalIcon");
    const modalTag = document.getElementById("modalTag");
    const modalTitle = document.getElementById("modalTitle");
    const modalDate = document.getElementById("modalDate");
    const modalBody = document.getElementById("modalBody");

    function openModal({ icon, tag, title, body, imgSrc = "", dateText = "" }) {
        if (!appModal) return;

        if (modalImage) {
            if (imgSrc) {
                modalImage.src = imgSrc;
                modalImage.alt = title;
                modalImage.hidden = false;
                modalImage.onerror = () => {
                    modalImage.hidden = true;
                    if (modalIcon) modalIcon.style.display = "block";
                };
                if (modalIcon) modalIcon.style.display = "none";
            } else {
                modalImage.hidden = true;
                if (modalIcon) {
                    modalIcon.style.display = "block";
                    modalIcon.textContent = icon || "🏫";
                }
            }
        } else if (modalIcon) {
            modalIcon.textContent = icon || "🏫";
        }

        if (modalTag) modalTag.textContent = tag || "GALLERY";
        if (modalTitle) modalTitle.textContent = title || "";

        if (modalDate) {
            if (dateText) {
                modalDate.textContent = `📅 ${dateText}`;
                modalDate.hidden = false;
            } else {
                modalDate.hidden = true;
            }
        }

        if (modalBody) modalBody.textContent = body || "";
        appModal.classList.add("open");
        appModal.setAttribute("aria-hidden", "false");
    }

    function closeModal() {
        if (!appModal) return;
        appModal.classList.remove("open");
        appModal.setAttribute("aria-hidden", "true");
    }

    document.querySelectorAll(".news-read-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            openModal({
                icon: btn.dataset.emoji || "📢",
                tag: btn.dataset.tag || "NEWS",
                title: btn.dataset.title || "School Announcement",
                body: btn.dataset.body || ""
            });
        });
    });

    if (modalClose) {
        modalClose.addEventListener("click", closeModal);
    }

    if (appModal) {
        appModal.addEventListener("click", (e) => {
            if (e.target === appModal) {
                closeModal();
            }
        });
    }

    // 7. Gallery Admin Upload System + Category Filtering
    const adminToggleBtn = document.getElementById("adminToggleBtn");
    const adminPanel = document.getElementById("adminPanel");
    const adminLoginModal = document.getElementById("adminLoginModal");
    const adminLoginClose = document.getElementById("adminLoginClose");
    const adminLoginForm = document.getElementById("adminLoginForm");
    const adminPinInput = document.getElementById("adminPinInput");
    const adminLoginError = document.getElementById("adminLoginError");
    const adminLogoutBtn = document.getElementById("adminLogoutBtn");
    const activityUploadForm = document.getElementById("activityUploadForm");
    const activityPhotosInput = document.getElementById("activityPhotos");
    const uploadPreviewGrid = document.getElementById("uploadPreviewGrid");
    const adminStatusMsg = document.getElementById("adminStatusMsg");
    const dynamicGalleryGrid = document.getElementById("dynamicGalleryGrid");
    const defaultGalleryGrid = document.getElementById("defaultGalleryGrid");
    const exportGalleryBtn = document.getElementById("exportGalleryBtn");
    const activityDateInput = document.getElementById("activityDate");

    let isAdminLoggedIn = sessionStorage.getItem("alwahid_admin_logged_in") === "true";
    let currentFilter = "all";

    if (activityDateInput && !activityDateInput.value) {
        activityDateInput.value = new Date().toISOString().split("T")[0];
    }

    function getSavedActivities() {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
        } catch {
            return [];
        }
    }

    function saveActivities(list) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    }

    // Compress image via Canvas so multiple phone photos fit smoothly in localStorage
    function compressImage(file, maxWidth = 900, quality = 0.78) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (event) => {
                const img = new Image();
                img.onload = () => {
                    let width = img.width;
                    let height = img.height;

                    if (width > maxWidth) {
                        height = Math.round((height * maxWidth) / width);
                        width = maxWidth;
                    }

                    const canvas = document.createElement("canvas");
                    canvas.width = width;
                    canvas.height = height;
                    const ctx = canvas.getContext("2d");
                    ctx.drawImage(img, 0, 0, width, height);
                    resolve(canvas.toDataURL("image/jpeg", quality));
                };
                img.onerror = reject;
                img.src = event.target.result;
            };
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    }

    function renderDynamicGallery() {
        if (!dynamicGalleryGrid) return;
        const activities = getSavedActivities();
        dynamicGalleryGrid.innerHTML = "";

        activities.forEach((item) => {
            if (currentFilter !== "all" && item.category !== currentFilter) {
                return;
            }

            const card = document.createElement("div");
            card.className = "gallery-item has-photo";
            card.dataset.category = item.category;

            const img = document.createElement("img");
            img.src = item.imageData;
            img.alt = item.title;
            img.className = "gallery-photo";

            const badge = document.createElement("span");
            badge.className = "gallery-badge";
            badge.textContent = item.category;

            const heading = document.createElement("h3");
            heading.textContent = item.title;

            const sub = document.createElement("small");
            sub.textContent = item.date ? `${item.date} • Click to view` : "Click to view";

            card.appendChild(img);
            card.appendChild(badge);
            card.appendChild(heading);
            card.appendChild(sub);

            if (isAdminLoggedIn) {
                const delBtn = document.createElement("button");
                delBtn.type = "button";
                delBtn.className = "gallery-delete-btn";
                delBtn.textContent = "🗑 Delete";
                delBtn.addEventListener("click", (e) => {
                    e.stopPropagation();
                    const updated = getSavedActivities().filter((entry) => entry.id !== item.id);
                    saveActivities(updated);
                    renderDynamicGallery();
                });
                card.appendChild(delBtn);
            }

            card.addEventListener("click", () => {
                openModal({
                    icon: "📸",
                    tag: item.category,
                    title: item.title,
                    dateText: item.date,
                    body: item.description || "School activity captured at Al Wahid School System Jatoi.",
                    imgSrc: item.imageData
                });
            });

            dynamicGalleryGrid.appendChild(card);
        });

        // Also filter default cards
        if (defaultGalleryGrid) {
            defaultGalleryGrid.querySelectorAll(".gallery-item").forEach((card) => {
                const cat = card.dataset.category || "";
                card.style.display = (currentFilter === "all" || cat === currentFilter) ? "flex" : "none";
            });
        }
    }

    function updateAdminUI() {
        if (!adminPanel || !adminToggleBtn) return;
        adminPanel.hidden = !isAdminLoggedIn;
        adminToggleBtn.textContent = isAdminLoggedIn
            ? "✅ Admin Mode Active (Add Photos Below)"
            : "🔐 Admin: Add Activity Photos";
        renderDynamicGallery();
    }

    function openAdminLogin() {
        if (!adminLoginModal) return;
        adminLoginModal.classList.add("open");
        adminLoginModal.setAttribute("aria-hidden", "false");
        if (adminPinInput) {
            adminPinInput.value = "";
            adminPinInput.focus();
        }
        if (adminLoginError) adminLoginError.textContent = "";
    }

    function closeAdminLogin() {
        if (!adminLoginModal) return;
        adminLoginModal.classList.remove("open");
        adminLoginModal.setAttribute("aria-hidden", "true");
    }

    // Bind default gallery cards to lightbox
    if (defaultGalleryGrid) {
        defaultGalleryGrid.querySelectorAll(".gallery-item").forEach((item) => {
            const photoEl = item.querySelector(".gallery-photo");
            if (photoEl) {
                photoEl.addEventListener("load", () => {
                    item.classList.add("has-photo");
                });
            }

            item.addEventListener("click", () => {
                const imgVisible = photoEl && photoEl.style.display !== "none" && photoEl.complete && photoEl.naturalWidth > 0;
                openModal({
                    icon: item.dataset.emoji || "🏫",
                    tag: item.dataset.category || "SCHOOL GALLERY",
                    title: item.dataset.title || "Campus Moment",
                    body: item.dataset.desc || "",
                    imgSrc: imgVisible ? item.dataset.img : ""
                });
            });
        });
    }

    // Category filter buttons
    document.querySelectorAll(".filter-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            currentFilter = btn.dataset.filter || "all";
            renderDynamicGallery();
        });
    });

    if (adminToggleBtn) {
        adminToggleBtn.addEventListener("click", () => {
            if (isAdminLoggedIn) {
                adminPanel.scrollIntoView({ behavior: "smooth" });
            } else {
                openAdminLogin();
            }
        });
    }

    if (adminLoginClose) {
        adminLoginClose.addEventListener("click", closeAdminLogin);
    }

    if (adminLoginModal) {
        adminLoginModal.addEventListener("click", (e) => {
            if (e.target === adminLoginModal) closeAdminLogin();
        });
    }

    if (adminLoginForm) {
        adminLoginForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const enteredPin = adminPinInput.value.trim();
            if (enteredPin === ADMIN_PIN) {
                isAdminLoggedIn = true;
                sessionStorage.setItem("alwahid_admin_logged_in", "true");
                closeAdminLogin();
                updateAdminUI();
                adminPanel.scrollIntoView({ behavior: "smooth" });
            } else {
                adminLoginError.textContent = "Incorrect PIN. Please try again (Default Demo PIN: 1234).";
            }
        });
    }

    if (adminLogoutBtn) {
        adminLogoutBtn.addEventListener("click", () => {
            isAdminLoggedIn = false;
            sessionStorage.removeItem("alwahid_admin_logged_in");
            updateAdminUI();
        });
    }

    // Live Thumbnail Preview on File Select
    if (activityPhotosInput && uploadPreviewGrid) {
        activityPhotosInput.addEventListener("change", () => {
            uploadPreviewGrid.innerHTML = "";
            const files = Array.from(activityPhotosInput.files || []);
            files.forEach((file) => {
                if (!file.type.startsWith("image/")) return;
                const img = document.createElement("img");
                img.className = "preview-thumb";
                img.src = URL.createObjectURL(file);
                img.alt = file.name;
                uploadPreviewGrid.appendChild(img);
            });
        });
    }

    // Publish Selected Activity Photos
    if (activityUploadForm) {
        activityUploadForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            const title = document.getElementById("activityTitle").value.trim();
            const category = document.getElementById("activityCategory").value;
            const date = document.getElementById("activityDate").value;
            const description = document.getElementById("activityDesc").value.trim();
            const selectedFiles = Array.from(activityPhotosInput.files || []);

            if (!title || selectedFiles.length === 0) {
                adminStatusMsg.textContent = "Please enter a title and select at least one photo.";
                return;
            }

            adminStatusMsg.textContent = "Optimizing and publishing photos...";

            try {
                const compressedList = await Promise.all(
                    selectedFiles.map((file) => compressImage(file))
                );

                const existing = getSavedActivities();
                const newEntries = compressedList.map((imgData, index) => ({
                    id: `${Date.now()}-${index}`,
                    title: selectedFiles.length > 1 ? `${title} (${index + 1})` : title,
                    category,
                    date,
                    description,
                    imageData: imgData
                }));

                saveActivities([...newEntries, ...existing]);
                activityUploadForm.reset();
                if (activityDateInput) {
                    activityDateInput.value = new Date().toISOString().split("T")[0];
                }
                if (uploadPreviewGrid) uploadPreviewGrid.innerHTML = "";

                adminStatusMsg.textContent = `✔ ${newEntries.length} photo(s) published to the gallery!`;
                renderDynamicGallery();
            } catch (err) {
                adminStatusMsg.textContent = "Storage limit reached or invalid image. Please delete older uploaded photos or choose fewer images.";
            }
        });
    }

    if (exportGalleryBtn) {
        exportGalleryBtn.addEventListener("click", () => {
            const data = JSON.stringify(getSavedActivities(), null, 2);
            const blob = new Blob([data], { type: "application/json" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "al-wahid-gallery-backup.json";
            a.click();
            URL.revokeObjectURL(url);
        });
    }

    // Initialize Gallery State & Check #admin URL hash
    if (dynamicGalleryGrid) {
        updateAdminUI();
        if (window.location.hash === "#admin" && !isAdminLoggedIn) {
            openAdminLogin();
        }
    }

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            closeModal();
            closeAdminLogin();
        }
    });
});
