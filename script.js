const statusImage = document.getElementById("statusImage");
const welcomeBtn = document.getElementById("welcomeBtn");

const successModal = document.getElementById("successModal");
const closeModal = document.getElementById("closeModal");

let toggleImage = true;

// สลับภาพไปมาระหว่างรอ
function updateImage() {
  statusImage.src = toggleImage ? "./left.jpg" : "./right.jpg";
  toggleImage = !toggleImage;
}

// คลิกปุ่มเพื่อเปิดป้ายต้อนรับ
welcomeBtn.addEventListener("click", function () {
  successModal.style.display = "flex";
  statusImage.src = "./happy.jpg"; // รูปดีใจ
  createHearts(); // เอฟเฟกต์หัวใจ
});

// ปิดป๊อปอัพ
closeModal.addEventListener("click", closePopup);
window.addEventListener("click", e => {
  if (e.target === successModal) closePopup();
});

function closePopup() {
  successModal.style.display = "none";
  statusImage.src = "./wait.jpg";
}

// เอฟเฟกต์หัวใจลอย
function createHearts() {
  for (let i = 0; i < 15; i++) {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = 2 + Math.random() * 3 + "s";
    document.body.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 5000);
  }
}
