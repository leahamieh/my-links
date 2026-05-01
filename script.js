// This adds a slight "pulse" animation to the links every 3 seconds
const links = document.querySelectorAll('.link-card');

function wiggleLinks() {
    links.forEach((link, index) => {
        setTimeout(() => {
            link.style.transform = "scale(1.05)";
            setTimeout(() => {
                link.style.transform = "scale(1)";
            }, 200);
        }, index * 150); // Staggers the movement for each link
    });
}

// Run the wiggle every 4 seconds
setInterval(wiggleLinks, 4000);