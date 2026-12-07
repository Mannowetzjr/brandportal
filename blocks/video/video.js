/**
 * Video — motion example. Plays an mp4 or embeds YouTube/Vimeo when a link is authored;
 * otherwise shows the poster frame labelled as a motion reference.
 * Rows: [poster image] [caption] [optional video link]
 * @param {Element} block The video block element
 */
function embedUrl(href) {
  const url = new URL(href);
  if (url.hostname.includes('youtu')) {
    const id = url.searchParams.get('v') || url.pathname.split('/').pop();
    return `https://www.youtube-nocookie.com/embed/${id}`;
  }
  if (url.hostname.includes('vimeo')) return `https://player.vimeo.com/video/${url.pathname.split('/').pop()}`;
  return null;
}

export default function decorate(block) {
  const picture = block.querySelector('picture') || block.querySelector('img');
  const link = block.querySelector('a[href]');
  const captionCell = [...block.querySelectorAll(':scope > div > div')]
    .find((cell) => cell.textContent.trim() && !cell.querySelector('a[href]'));

  const media = document.createElement('div');
  media.className = 'video-media';

  if (link && /\.mp4($|\?)/.test(link.href)) {
    const video = document.createElement('video');
    video.controls = true;
    video.preload = 'none';
    video.src = link.href;
    const img = picture?.querySelector('img') || picture;
    if (img?.src) video.poster = img.src;
    media.append(video);
  } else if (link && embedUrl(link.href)) {
    const iframe = document.createElement('iframe');
    iframe.src = embedUrl(link.href);
    iframe.title = captionCell?.textContent.trim() || 'Video';
    iframe.loading = 'lazy';
    iframe.allow = 'encrypted-media; picture-in-picture';
    iframe.allowFullscreen = true;
    media.append(iframe);
  } else {
    if (picture) media.append(picture);
    const badge = document.createElement('span');
    badge.className = 'video-badge';
    badge.textContent = 'Motion reference';
    media.append(badge);
  }

  const figure = document.createElement('figure');
  figure.append(media);
  if (captionCell) {
    const caption = document.createElement('figcaption');
    caption.append(...captionCell.childNodes);
    figure.append(caption);
  }
  block.replaceChildren(figure);
}
