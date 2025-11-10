const swt_tm = document.querySelector("#theme-toggle");

const page = document.documentElement;

swt_tm.addEventListener("click", () => {
  const theme = page.getAttribute("data-theme") === "light" ? "dark" : "light";

  page.setAttribute("data-theme", theme);
});


document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
      e.preventDefault();

      document.querySelector(this.getAttribute('href')).scrollIntoView({
          behavior: 'smooth'
      });
  });
});

$(document).on('click', 'a[href^="#"]', function (event) {
  event.preventDefault();

  $('html, body').animate({
      scrollTop: $($.attr(this, 'href')).offset().top
  }, 500);
});


