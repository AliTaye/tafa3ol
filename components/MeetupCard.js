import { elementFromHtml, escapeHtml, setExternalLink } from '../js/dom.js';
import { clockIcon, locationIcon } from './icons.js';

const sponsorStyles = {
  sky: 'text-sky-400',
  emerald: 'text-emerald-400',
};

function sponsorBadge(sponsor) {
  if (!sponsor) return '';
  const style = sponsorStyles[sponsor.style] ?? sponsorStyles.sky;
  return `<span class="hidden sm:flex px-2.5 py-1 rounded-lg bg-slate-800/80 ${style} backdrop-blur-md font-medium text-[11px] border border-slate-700/60 items-center gap-1">
    <span>${escapeHtml(sponsor.label)}</span>
  </span>`;
}

function meetupHead(meetup) {
  return `<div class="relative h-32 sm:h-40 w-full overflow-hidden bg-gradient-to-br from-slate-900 to-brand-navy">
    ${meetup.cover ? `<img data-meetup-cover alt="${escapeHtml(meetup.imageAlt || meetup.title)}" class="w-full h-full object-cover opacity-25 mix-blend-luminosity transition-transform duration-500 group-hover:scale-105" />` : ''}
    <div class="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/50 to-transparent"></div>
    <div class="absolute top-3.5 inset-x-4 flex items-center justify-between gap-2 text-xs">
      <span class="px-2 sm:px-2.5 py-1 rounded-lg bg-slate-800/80 text-slate-200 backdrop-blur-md font-medium text-[9px] sm:text-[11px] border border-slate-700/60 flex items-center gap-1">
        <span>${escapeHtml(meetup.dateLabel)}</span>
      </span>
      ${sponsorBadge(meetup.sponsor)}
    </div>
    <div class="absolute bottom-3 inset-x-4">
      <span class="text-[10px] sm:text-[11px] font-semibold text-slate-400">لقاء تفاعل #${escapeHtml(meetup.id)}</span>
      <h3 class="text-xs sm:text-base font-bold font-display text-white leading-snug group-hover:text-emerald-300 transition-colors line-clamp-2">${escapeHtml(meetup.title)}</h3>
    </div>
  </div>`;
}

/** عقدة واحدة فقط لكل لقاء؛ وجود تغطية لا يغير تصنيف اللقاء. */
export function MeetupCard(meetup) {
  const upcoming = meetup.status === 'upcoming';
  const clickable = Boolean(meetup.coverageUrl);
  const tag = clickable ? 'a' : 'div';
  const classes = 'meetup-card solid-card rounded-2xl overflow-hidden flex flex-col justify-between bg-slate-50/70 opacity-95 group hover:border-brand-green/60 transition-all cursor-default';

  const card = elementFromHtml(`<${tag} class="${classes}" data-type="${upcoming ? 'upcoming' : 'past'}">
    <div>
      ${meetupHead(meetup)}
      <div class="p-4 sm:p-5">
        <p class="text-ink-600 text-[10px] sm:text-sm leading-relaxed mb-2">${escapeHtml(meetup.description)}</p>
      </div>
    </div>
    <div class="px-4 sm:px-5 pb-4 sm:pb-5 pt-3 border-t border-slate-200/80 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between text-ink-600 font-medium text-[9px] sm:text-[11px]">
      <div class="flex items-center gap-1.5">
        ${locationIcon('text-brand-green')}
        <span class="min-w-0">${escapeHtml(meetup.location)}</span>
      </div>
      <div class="flex items-center gap-1.5 whitespace-nowrap">
        ${clockIcon()}
        <span>${escapeHtml(meetup.timeLabel ?? (upcoming ? 'يُعلن قريبًا' : 'غير متاح'))}</span>
      </div>
    </div>
  </${tag}>`);

  if (clickable) {
    setExternalLink(card, meetup.coverageUrl);
    card.title = 'مشاهدة تغطية اللقاء على منصة X';
    card.classList.replace('cursor-default', 'cursor-pointer');
    card.classList.add('text-inherit', 'no-underline');
  }

  const cover = card.querySelector('[data-meetup-cover]');
  if (cover) {
    cover.addEventListener('error', () => { cover.style.display = 'none'; });
    cover.src = meetup.cover;
  }

  return card;
}
