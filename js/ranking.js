
const gallery = document.getElementById("galleryWrapper");

if (gallery) {
    let isDragging = false;
    let startX = 0;
    let scrollLeft = 0;

    gallery.addEventListener("mousedown", (e) => {
        isDragging = true;
        startX = e.pageX - gallery.offsetLeft;
        scrollLeft = gallery.scrollLeft;
        gallery.style.cursor = "grabbing";
    });

    gallery.addEventListener("mouseleave", () => {
        isDragging = false;
        gallery.style.cursor = "grab";
    });

    gallery.addEventListener("mouseup", () => {
        isDragging = false;
        gallery.style.cursor = "grab";
    });

    gallery.addEventListener("mousemove", (e) => {
        if (!isDragging) return;

        e.preventDefault();

        const x = e.pageX - gallery.offsetLeft;
        const walk = (x - startX) * 1.5;

        gallery.scrollLeft = scrollLeft - walk;
    });
}
