// JS pentru Daily Log - previzualizare imagine, salvare localStorage, feedback vizual

document.addEventListener('DOMContentLoaded', () => {
	setupImagePreview();
	setupFormSubmit();
});

function setupImagePreview() {
	const input = document.getElementById('poza_mancare_upload');
	const preview = document.getElementById('image_preview');
	if (!input || !preview) return;

	preview.textContent = 'Previzualizare imagine';

	input.addEventListener('change', () => {
		const file = input.files && input.files[0];
		if (!file) { preview.textContent = 'Previzualizare imagine'; return; }
		const reader = new FileReader();
		reader.onload = (e) => {
			preview.style.backgroundImage = `url('${e.target.result}')`;
			preview.style.backgroundSize = 'cover';
			preview.style.backgroundPosition = 'center';
			preview.textContent = '';
		};
		reader.readAsDataURL(file);
	});
}

function setupFormSubmit() {
	const form = document.getElementById('daily_log_form');
	if (!form) return;

	form.addEventListener('submit', (e) => {
		e.preventDefault();
		const weight = (document.getElementById('greutate_input') || {}).value || '';
		const calories = (document.getElementById('calorii_input') || {}).value || '';
		const notes = (document.getElementById('alte_note_textarea') || {}).value || '';

		const entry = { ts: new Date().toISOString(), weight, calories, notes };
		const key = 'formaMea_daily_log';
		const existing = JSON.parse(localStorage.getItem(key) || '[]');
		existing.push(entry);
		localStorage.setItem(key, JSON.stringify(existing));

		showToast('💾 Daily Log salvat local!');
		form.reset();
		const preview = document.getElementById('image_preview');
		if (preview) { preview.style.backgroundImage = 'none'; preview.textContent = 'Previzualizare imagine'; }
	});
}

function showToast(text) {
	const toast = document.createElement('div');
	toast.textContent = text;
	toast.style.position = 'fixed';
	toast.style.bottom = '20px';
	toast.style.right = '20px';
	toast.style.background = 'linear-gradient(135deg, #4CAF50, #2196F3)';
	toast.style.color = '#fff';
	toast.style.padding = '0.75rem 1rem';
	toast.style.borderRadius = '12px';
	toast.style.fontWeight = '700';
	toast.style.zIndex = '9999';
	toast.style.transform = 'translateY(100%)';
	toast.style.transition = 'transform 0.3s ease';
	document.body.appendChild(toast);
	setTimeout(() => (toast.style.transform = 'translateY(0)'), 50);
	setTimeout(() => {
		toast.style.transform = 'translateY(100%)';
		setTimeout(() => toast.remove(), 300);
	}, 1800);
}


