// Swap a video card for the YouTube player on click. Nothing loads from
// YouTube until then; without JS the card is a plain link to YouTube.
document.querySelectorAll<HTMLAnchorElement>('.video[data-youtube]').forEach((card) => {
  const id = card.dataset.youtube;
  if (!id) return;
  card.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return; // let "open in new tab" work
    e.preventDefault();
    const frame = document.createElement('div');
    frame.className = card.classList.contains('feature__media') ? 'video__frame video__frame--feature' : 'video__frame';
    const iframe = document.createElement('iframe');
    const start = card.dataset.start ? `&start=${card.dataset.start}` : '';
    iframe.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0${start}`;
    iframe.title = card.dataset.title ?? 'YouTube video';
    iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    iframe.allowFullscreen = true;
    frame.append(iframe);
    card.replaceWith(frame);
    iframe.focus();
  });
});

// "Coming up" rows: show the start in the visitor's own timezone, and keep
// the label honest between daily rebuilds.
document.querySelectorAll<HTMLElement>('.soon[data-start]').forEach((row) => {
  const start = new Date(row.dataset.start!);
  const mins = (Date.now() - start.getTime()) / 60000;
  const label = row.querySelector('.soon__label')!;
  if (mins > 180) return row.remove(); // aired; it'll appear as an episode after the next feed update
  if (mins >= 0) {
    label.textContent = 'Live now';
    row.classList.add('is-live');
  }
  row.querySelector('.soon__when')!.textContent = start.toLocaleString(undefined, {
    weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit', timeZoneName: 'short',
  });
});

// "Copy" next to the email address: works where mailto: links don't.
document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy!);
      btn.textContent = 'Copied ✓';
    } catch {
      btn.textContent = btn.dataset.copy!; // clipboard blocked: show it to select by hand
    }
    setTimeout(() => (btn.textContent = 'Copy'), 2500);
  });
});

// Carousel: native horizontal scroll (swipe/trackpad) plus prev/next buttons.
document.querySelectorAll<HTMLElement>('.carousel').forEach((carousel) => {
  const track = carousel.querySelector<HTMLElement>('.carousel__track')!;
  const buttons = carousel.querySelectorAll<HTMLButtonElement>('.carousel__btn');
  const step = () => {
    const slide = track.querySelector<HTMLElement>('.carousel__slide');
    return slide ? slide.offsetWidth + parseFloat(getComputedStyle(track).columnGap || '0') : track.clientWidth;
  };
  const update = () => {
    const max = track.scrollWidth - track.clientWidth;
    buttons[0].disabled = track.scrollLeft <= 2;
    buttons[1].disabled = track.scrollLeft >= max - 2;
    carousel.classList.toggle('is-static', max <= 2);
  };
  buttons.forEach((b) =>
    b.addEventListener('click', () => track.scrollBy({ left: Number(b.dataset.dir) * step(), behavior: 'smooth' })),
  );
  track.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
});
