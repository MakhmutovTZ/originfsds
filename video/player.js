(() => {
  const screen = document.querySelector('.film-screen');
  const cover = screen?.querySelector('.film-cover');
  if (!cover) return;

  const id = new URL(cover.href).searchParams.get('v');
  if (!id || !/^[\w-]{11}$/.test(id)) return;

  function play(event) {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();

    let frame = screen.querySelector('iframe');
    if (!frame) {
      frame = document.createElement('iframe');
      frame.title = 'MAKHMUTOV — Happy Birthday (Official Animated Music Video)';
      frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen; web-share';
      frame.allowFullscreen = true;
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      frame.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&playsinline=1&rel=0';
      screen.replaceChildren(frame);
    }
    frame.focus({ preventScroll: true });
  }

  document.querySelectorAll('[data-watch]').forEach(link => link.addEventListener('click', play));
})();
