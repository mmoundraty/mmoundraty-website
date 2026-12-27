/** Entry point: fills the page with content, then switches on the interactive parts. */

import { footerLinks } from '../content/footer-links.js';
import { jobs } from '../content/jobs.js';
import { photos } from '../content/photos.js';
import { profile } from '../content/profile.js';
import { projects } from '../content/projects/index.js';
import { skills } from '../content/skills.js';

import { renderAbout } from './components/about.js';
import { renderDoorSign } from './components/door-sign.js';
import { renderFooterLinks } from './components/footer-links.js';
import { createHero } from './components/hero.js';
import { createPhotoStrip } from './components/photo-strip.js';
import { renderProfileText } from './components/profile-text.js';
import { createProjectBook } from './components/project-book.js';
import { createScrollProgress } from './components/scroll-progress.js';
import { highlightCurrentSection } from './components/section-highlight.js';
import { createSkillPicker } from './components/skill-picker.js';
import { renderTickets } from './components/tickets.js';
import { find, findAll } from './utils/dom.js';

renderProfileText(document.body, profile);
renderDoorSign(find('.door-sign__board'), profile.isOpenForWork);
renderTickets(find('.ticket-list'), jobs);
renderAbout(find('.about'), profile);
renderFooterLinks(find('.footer-links'), footerLinks);
find('#current-year').textContent = new Date().getFullYear();

createHero(find('.hero'), profile);
createScrollProgress(find('.scroll-progress'));
highlightCurrentSection(findAll('.site-nav__link'), findAll('main > section'));
createProjectBook(find('.project-book'), projects);
createPhotoStrip(find('.photo-strip'), photos);
createSkillPicker(find('.skills'), skills);
