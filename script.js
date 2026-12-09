$(function () { // runs after page is ready
  // 1. Phone menu: open/close on click
  $('#menuBtn').click(function () { $('#menu').toggleClass('open'); });

  // 2. Underline the link of the page we are on
  var page = location.pathname.split('/').pop() || 'index.html';
  $('nav a[href="' + page + '"]').addClass('active');

  // 3. Dark mode: remember choice in the browser
  if (localStorage.getItem('dark') == '1') $('body').addClass('dark');
  $('#modeBtn').click(function () {
    $('body').toggleClass('dark');
    localStorage.setItem('dark', $('body').hasClass('dark') ? '1' : '0');
  });

  // 4. Typing effect (only on home page where #typed exists)
  var words = ['Python Developer', 'Web Developer', 'CSE Student'], w = 0, c = 0;
  function type() {
    var t = words[w];
    $('#typed').text(t.slice(0, ++c));      // show one more letter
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

  // 6. On scroll: reveal boxes + show "back to top" button
  $(window).on('scroll', function () {
    reveal();
    $('#topBtn').toggle($(this).scrollTop() > 300);
  });
  $('#topBtn').click(function () { $('html,body').animate({ scrollTop: 0 }, 400); });

  // 7. Footer year
  $('#year').text(new Date().getFullYear());
});
