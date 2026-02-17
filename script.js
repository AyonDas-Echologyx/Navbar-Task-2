(() => {
    const btn = document.getElementById("viewsBtn");
    const li = btn.closest(".navItem--dropdown");

    function setOpen(open) {
        li.classList.toggle("open", open);
        btn.setAttribute("aria-expanded", open ? "true" : "false");
    }


    btn.addEventListener("click", (e) => {
        e.preventDefault();
        setOpen(!li.classList.contains("open"));
    });

    document.addEventListener("click", (e) => {
        if (!e.target.closest(".navItem--dropdown")) setOpen(false);
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") setOpen(false);
    });
})();