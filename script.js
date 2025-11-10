document.addEventListener('DOMContentLoaded', function() {
  const swt_tm = document.querySelector("#theme-toggle");
  const page = document.documentElement;

  if (swt_tm) {
      swt_tm.addEventListener("click", () => {
          const theme = page.getAttribute("data-theme") === "light" ? "dark" : "light";
          page.setAttribute("data-theme", theme);
      });
  }

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
          e.preventDefault();
          document.querySelector(this.getAttribute('href')).scrollIntoView({
              behavior: 'smooth'
          });
      });
  });
  
  const btn_hide_UI = document.querySelector("#close-nav-ui");
    const btn_show_UI = document.querySelector("#show-nav-ui");
    const UI_Block = document.querySelector(".nav-ui-block");

    if (btn_show_UI && UI_Block) {
        btn_show_UI.addEventListener("click", () => {
            UI_Block.classList.remove("hidden");
        });
    }

    if (btn_hide_UI && UI_Block) {
        btn_hide_UI.addEventListener("click", () => {
            UI_Block.classList.add("hidden");
        });
    }

    const navLinks = document.querySelectorAll('.nav-ui-list a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (UI_Block) {
                UI_Block.classList.add('hidden');
            }
        });
    });
});




