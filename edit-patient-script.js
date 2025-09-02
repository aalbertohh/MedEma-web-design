// JS pentru pagina de editare pacient - efecte ușoare pentru copii

document.addEventListener('DOMContentLoaded', () => {
	setupChips();
	setupFormUX();
	setupEditButtonsNavigation();
});

function setupChips() {
	const chips = document.querySelectorAll('.chip');
	chips.forEach((chip) => {
		chip.addEventListener('click', () => {
			const input = chip.querySelector('input');
			if (input) input.checked = true;
			chip.style.transform = 'scale(1.05)';
			setTimeout(() => (chip.style.transform = 'scale(1)'), 150);
		});
	});
}

function setupFormUX() {
	const inputs = document.querySelectorAll('.edit-form input, .edit-form select');
	inputs.forEach((el) => {
		el.addEventListener('focus', () => {
			el.style.boxShadow = '0 0 0 4px rgba(33, 150, 243, 0.15)';
		});
		el.addEventListener('blur', () => {
			el.style.boxShadow = 'none';
		});
	});

	const form = document.querySelector('#edit_patient_form');
	if (form) {
		form.addEventListener('submit', (e) => {
			e.preventDefault();
			showSavedToast();
		});
	}
}

function showSavedToast() {
	const toast = document.createElement('div');
	toast.textContent = '💾 Date salvate!';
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

// Conectează butonul ✏️ din tabel către pagina curentă
function setupEditButtonsNavigation() {
	const editButtons = document.querySelectorAll('.edit-btn');
	editButtons.forEach((btn) => {
		btn.addEventListener('click', (e) => {
			e.preventDefault();
			window.location.href = 'edit-patient.html';
		});
	});
}


