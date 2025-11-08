// 부드러운 스크롤
function smoothScrollTo(selector) {
  const el = document.querySelector(selector);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.pageYOffset - 70;
  window.scrollTo({ top, behavior: "smooth" });
}

// 메뉴 클릭
document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const target = link.getAttribute("href");
    smoothScrollTo(target);
  });
});

// 주요 버튼
const toContact = document.getElementById("scrollToContact");
if (toContact) {
  toContact.addEventListener("click", () => smoothScrollTo("#contact"));
}

const learnMore = document.getElementById("learnMoreBtn");
if (learnMore) {
  learnMore.addEventListener("click", () => smoothScrollTo("#solutions"));
}

// 시연 가이드
const demoBtn = document.getElementById("demoBtn");
if (demoBtn) {
  demoBtn.addEventListener("click", () => {
    alert(
      [
        "시연 가이드",
        "1) 상단 메뉴 클릭 → 각 섹션으로 부드럽게 이동되는지 보여주세요.",
        "2) HERO와 솔루션/갤러리의 파란 톤 클린룸·엔지니어 이미지를 활용해 회사 소개를 설명하세요.",
        "3) 문의 폼 작성 후 제출 → '데모용 접수 완료' 메시지가 뜨는 것을 보여주면 충분합니다."
      ].join("\n")
    );
  });
}

// 폼 제출 (데모용)
const form = document.getElementById("contactForm");
const statusEl = document.getElementById("formStatus");

if (form && statusEl) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const company = document.getElementById("company").value.trim();
    const email = document.getElementById("email").value.trim();
    const topic = document.getElementById("topic").value;

    if (!name || !company || !email || !topic) {
      statusEl.style.color = "#f97316";
      statusEl.textContent = "필수 항목을 모두 입력해주세요.";
      return;
    }

    statusEl.style.color = "#22c55e";
    statusEl.textContent =
      name + "님, 문의(데모)가 정상적으로 접수되었습니다. 이 화면을 시연에 활용하시면 됩니다.";

    form.reset();
  });
}
