const workDetailsDialog = document.getElementById('web-work-dialog');
const workDetailsTrigger = document.querySelector('.pricing-details-trigger');

if (workDetailsDialog && workDetailsTrigger) {
  workDetailsTrigger.addEventListener('click', function () {
    workDetailsDialog.showModal();
  });

  workDetailsDialog.addEventListener('click', function (event) {
    if (event.target === workDetailsDialog) workDetailsDialog.close();
  });
}

$(function () {
  $(window).scroll(function () {
    $(".effect-fade").each(function () {
      var elemPos = $(this).offset().top;
      var scroll = $(window).scrollTop();
      var windowHeight = $(window).height();
      if (scroll > elemPos - windowHeight) {
        $(this).addClass("effect-scroll");
      }
    });
  });
});

document.querySelectorAll('.site-header a[href^="#"], .hero-consult').forEach(function (link) {
  link.addEventListener('click', function (event) {
    var target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    event.preventDefault();
    var header = document.querySelector('.site-header');
    var offset = header ? header.getBoundingClientRect().height : 0;
    var top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  });
});
