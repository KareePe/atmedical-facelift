// ===== Back to top =====
// แสดงปุ่มก็ต่อเมื่อเลื่อนลงมาเกิน 1 หน้าจอแล้ว
(function () {
  const btn = document.getElementById("back-to-top");
  if (!btn) return;

  let ticking = false;

  function update() {
    btn.dataset.visible = String(window.scrollY > window.innerHeight);
    ticking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    },
    { passive: true },
  );

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  update(); // เผื่อโหลดหน้ามาแล้วอยู่กลางหน้า (refresh / anchor link)
})();
