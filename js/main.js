document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.querySelector(".nav-links");

  const closeMenu = () => {
    navLinks?.classList.remove("open");
    navToggle?.classList.remove("open");
    document.body.classList.remove("menu-open");
  };

  const openMenu = () => {
    navLinks?.classList.add("open");
    navToggle?.classList.add("open");
    document.body.classList.add("menu-open");
  };

  navToggle?.addEventListener("click", () => {
    if (navLinks?.classList.contains("open")) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  navLinks?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
      closeMenu();
    }
  });

  const PC_NAMES = {
    1: "Cyber Storm",
    2: "Neon Pulse",
    3: "Phantom Edge",
    4: "Vortex Pro",
    5: "Apex Legend",
  };

  const bookingForm = document.getElementById("bookingForm");
  const formMessage = document.getElementById("formMessage");

  bookingForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    formMessage.hidden = true;
    formMessage.className = "form-message";

    const formData = new FormData(bookingForm);
    const name = (formData.get("name") || "").trim();
    const phone = (formData.get("phone") || "").trim();
    const pcId = formData.get("pc_id");
    const hours = formData.get("hours");

    if (!name || !phone || !pcId || !hours) {
      formMessage.hidden = false;
      formMessage.textContent = "Заполните все поля";
      formMessage.classList.add("error");
      return;
    }

    const pcName = PC_NAMES[pcId] || `ПК #${pcId}`;
    formMessage.hidden = false;
    formMessage.textContent = `Заявка принята! ПК #${pcId} (${pcName}), ${hours} ч. Мы перезвоним на ${phone}.`;
    formMessage.classList.add("success");
    bookingForm.reset();
  });

  document.querySelectorAll(".pc-card").forEach((card) => {
    card.addEventListener("click", () => {
      const pcId = card.dataset.pcId;
      const select = bookingForm?.querySelector("[name=pc_id]");
      const option = select?.querySelector(`option[value="${pcId}"]`);

      if (select && option && !option.disabled) {
        select.value = pcId;
        document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
});
