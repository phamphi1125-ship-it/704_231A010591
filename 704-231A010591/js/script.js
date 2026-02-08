// Script dùng chung cho toàn bộ website
console.log("Website 704-231A010591 đã load thành công");

// Highlight menu đang active (ăn điểm tinh tế)
document.querySelectorAll(".nav-links a").forEach(link => {
    if (link.href === window.location.href) {
        link.style.color = "#fff";
        link.style.borderBottom = "2px solid #fff";
        link.style.paddingBottom = "4px";
    }
});
