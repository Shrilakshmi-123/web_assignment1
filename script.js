$(function () { // runs after the page is ready

  // 1. Phone menu: open / close on click
  $('#menuBtn').on('click', function () {
    var open = $('#menu').toggleClass('open').hasClass('open');
    $(this).attr('aria-expanded', open).html(open ? '&#10005;' : '&#9776;');
  });
  // close the phone menu after choosing a link
  $('#menu a').on('click', function () {
    $('#menu').removeClass('open');
    $('#menuBtn').attr('aria-expanded', false).html('&#9776;');
  });

  // 2. Highlight the link of the page we are on
  var page = location.pathname.split('/').pop() || 'index.html';
  $('nav #menu a[href="' + page + '"]').addClass('active').attr('aria-current', 'page');

  // 3. Dark mode: remember the choice in the browser
  function setIcon() { $('#modeBtn').html($('body').hasClass('dark') ? '&#9728;&#65039;' : '&#127769;'); }
  try { if (localStorage.getItem('dark') == '1') $('body').addClass('dark'); } catch (e) {}
  setIcon();
  $('#modeBtn').on('click', function () {
    $('body').toggleClass('dark');
    try { localStorage.setItem('dark', $('body').hasClass('dark') ? '1' : '0'); } catch (e) {}
    setIcon();
  });

  // 4. Typing effect (only on the home page where #typed exists)
  var words = ['Python Developer', 'Web Developer', 'CSE Student'], w = 0, c = 0;
  function type() {
    var t = words[w];
    $('#typed').text(t.slice(0, ++c));                 // show one more letter
    if (c == t.length) { w = (w + 1) % words.length; c = 0; setTimeout(type, 1500); } // next word
    else setTimeout(type, 100);
  }
  if ($('#typed').length) type();

  // 5. Fade-in: show boxes when they come on screen
  function reveal() {
    $('.fade').each(function () {
      if ($(this).offset().top < $(window).scrollTop() + $(window).height() - 40) $(this).addClass('show');
    });
  }
  reveal();

  // 6. On scroll: reveal boxes, back-to-top button, progress bar, nav shadow
  $(window).on('scroll resize', function () {
    reveal();
    var st = $(window).scrollTop(), max = $(document).height() - $(window).height();
    $('#topBtn').toggle(st > 300);
    $('#progress').css('width', (max > 0 ? st / max * 100 : 0) + '%');
    $('nav').toggleClass('scrolled', st > 10);
  }).trigger('scroll');

  // 7. Smooth scrolling for back-to-top and in-page links
  $('#topBtn').on('click', function () { $('html,body').animate({ scrollTop: 0 }, 500); });
  $('a[href^="#"]').on('click', function (e) {
    var target = $(this.hash);
    if (target.length) { e.preventDefault(); $('html,body').animate({ scrollTop: target.offset().top - 80 }, 500); }
  });

  // 8. Footer year
  $('#year').text(new Date().getFullYear());

  // 9. If a picture is missing, show a neat placeholder instead of a broken icon
  function checkImg(img) {
    if (img.complete && img.naturalWidth === 0) markMissing(img);
  }
  function markMissing(img) {
    $(img).closest('.photo-wrap').addClass('no-photo');
    $(img).closest('.cert').addClass('no-img');
  }
  $('.photo-wrap img, .cert img').each(function () {
    checkImg(this);
    $(this).on('error', function () { markMissing(this); });
  });

  // 10. Certificates: click a picture to see it big
  $('body').append('<div id="lightbox" role="dialog" aria-label="Certificate preview"><img alt=""></div>');
  $('.cert img').on('click', function () {
    $('#lightbox img').attr({ src: this.src, alt: this.alt });
    $('#lightbox').addClass('open');
  });
  $('#lightbox').on('click', function () { $(this).removeClass('open'); });
  $(document).on('keydown', function (e) { if (e.key === 'Escape') $('#lightbox').removeClass('open'); });
});
