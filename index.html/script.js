function reply(answer) {
  if (answer === "yes") {
    window.location.href = "yes.html"; // يفتح صفحة التهنئة
  }
}

const noBtn = document.getElementById("noBtn");
const duck = document.getElementById("duck");
const container = document.querySelector(".container");

// دالة عامة تخلي أي عنصر يهرب من الماوس
function moveAway(element, e, range = 120, force = 200) {
  const rect = element.getBoundingClientRect();
  const mouseX = e.clientX;
  const mouseY = e.clientY;

  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;

  const distanceX = mouseX - centerX;
  const distanceY = mouseY - centerY;

  const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

  if (distance < range) {
    const offsetX = (distanceX / distance) * force;
    const offsetY = (distanceY / distance) * force;

    let newLeft = element.offsetLeft - offsetX;
    let newTop = element.offsetTop - offsetY;

    // لو وصل أقصى اليمين أو الشمال، يهرب لفوق أو لتحت
    if (newLeft <= 0 || newLeft >= container.offsetWidth - rect.width) {
      newTop -= force; // يطلع لفوق
    }
    if (newTop <= 0 || newTop >= container.offsetHeight - rect.height) {
      newLeft -= force; // يهرب ناحية الشمال
    }

    // تأكد إنه يفضل جوه الـ container
    newLeft = Math.max(0, Math.min(newLeft, container.offsetWidth - rect.width));
    newTop = Math.max(0, Math.min(newTop, container.offsetHeight - rect.height));

    element.style.position = "absolute";
    element.style.left = `${newLeft}px`;
    element.style.top = `${newTop}px`;

    // شغل الأنيميشن الاهتزاز
    element.style.animation = "shake 0.5s";
  } else {
    element.style.animation = "";
  }
}

// نخلي زر "لا" والبطه يهربوا من الماوس
document.addEventListener("mousemove", (e) => {
  moveAway(noBtn, e, 100, 200);
});
