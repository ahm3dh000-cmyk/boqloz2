    const btn = document.getElementById("hamburgerBtn");
    const links = document.getElementById("navbarLinks");

    btn.addEventListener("click", () => {
        btn.classList.toggle("active");
        links.classList.toggle("show");
    });

