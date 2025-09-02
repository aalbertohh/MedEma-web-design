// JS pentru Ghidul părinților: acordeon simplu și mici animații

document.addEventListener('DOMContentLoaded', () => {
	setupAccordion();
	animateSections();
});

function setupAccordion() {
	const cards = document.querySelectorAll('.month-card');
	cards.forEach((card) => {
		const title = card.querySelector('.month-title');
		const block = card.querySelector('.section-block');
		if (!title || !block) return;

		// Stare inițială
		block.style.maxHeight = block.scrollHeight + 'px';
		block.style.overflow = 'hidden';
		block.style.transition = 'max-height 0.3s ease';

		title.style.cursor = 'pointer';
		title.addEventListener('click', () => {
			if (block.style.maxHeight && block.style.maxHeight !== '0px') {
				block.style.maxHeight = '0px';
			} else {
				block.style.maxHeight = block.scrollHeight + 'px';
			}
		});
	});
}

function animateSections() {
	const sections = document.querySelectorAll('.month-card, .final-message');
	sections.forEach((section, index) => {
		section.style.opacity = '0';
		section.style.transform = 'translateY(30px)';
		setTimeout(() => {
			section.style.transition = 'all 0.5s ease';
			section.style.opacity = '1';
			section.style.transform = 'translateY(0)';
		}, 150 + index * 120);
	});
}


