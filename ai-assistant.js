// Floating AI Assistant logic
// - Renders a small chat bubble and an expandable panel
// - Uses window.AI_CONFIG (see config/ai-config.js) for AI settings
// - Falls back to a local simulated reply if apiKey is missing

function createAIAssistant() {
	if (document.getElementById('ai_assistant_bubble')) return;

	const styleLink = document.createElement('link');
	styleLink.rel = 'stylesheet';
	// Use new, organized path for styles
	styleLink.href = 'assets/ai/ai-assistant.css';
	document.head.appendChild(styleLink);

	const container = document.createElement('div');
	container.id = 'ai_assistant_bubble';
	container.innerHTML = `
		<div id="bubble_minimizat" title="Asistent Digital">
			<div class="avatar"><img src="assets/ai/avatar-sano.svg" alt="Sano" /></div>
		</div>
		<div id="caseta_chat_extinsa" aria-hidden="true">
			<div class="chat_header">
				<div class="header_left">
					<div class="avatar"><img src="assets/ai/avatar-sano.svg" alt="Sano" /></div>
					<span>Sano • Asistent Digital</span>
				</div>
				<button class="close_button" aria-label="Închide">×</button>
			</div>
			<div class="chat_zona_mesaje" id="zona_mesaje_scroll">
				<div class="bubble bubble_user">Bună ziua!</div>
				<div class="bubble bubble_ai">Salut! Sunt Sano. Cum te pot ajuta?</div>
			</div>
			<div class="input_bar">
				<input id="mesaj_input" type="text" placeholder="Scrie un mesaj..." />
				<button id="send_button">Trimite</button>
			</div>
		</div>
	`;

	document.body.appendChild(container);

	const bubble = container.querySelector('#bubble_minimizat');
	const panel = container.querySelector('#caseta_chat_extinsa');
	const closeBtn = container.querySelector('.close_button');
	const input = container.querySelector('#mesaj_input');
	const send = container.querySelector('#send_button');
	const messages = container.querySelector('#zona_mesaje_scroll');

	// Periodic friendly nudges (shown when panel is closed)
	const nudgeMessages = [
		{ emoji: '💧', text: 'Ai băut apă azi? Hai cu un pahar!' },
		{ emoji: '🍎', text: 'Idee de gustare: un fruct colorat!' },
		{ emoji: '🚶', text: 'O plimbare scurtă după masă te ajută!' },
		{ emoji: '🌈', text: 'Farfurie colorată = energie veselă!' }
	];

	let nudgeTimer = null;
	function showNudge() {
		if (panel.classList.contains('open')) return;
		const pick = nudgeMessages[Math.floor(Math.random() * nudgeMessages.length)];
		const n = document.createElement('div');
		n.className = 'sano_nudge';
		n.innerHTML = `<span class="emoji">${pick.emoji}</span><span>${pick.text}</span>`;
		document.body.appendChild(n);
		requestAnimationFrame(() => { n.classList.add('show'); });
		setTimeout(() => {
			n.classList.remove('show');
			setTimeout(() => n.remove(), 250);
		}, 4000);
	}

	function startNudges() {
		stopNudges();
		nudgeTimer = setInterval(showNudge, 20000); // every 20 seconds
	}
	function stopNudges() {
		if (nudgeTimer) { clearInterval(nudgeTimer); nudgeTimer = null; }
	}

	function openPanel() {
		panel.classList.add('open');
		panel.setAttribute('aria-hidden', 'false');
		input.focus();
		stopNudges();
	}
	function closePanel() {
		panel.classList.remove('open');
		panel.setAttribute('aria-hidden', 'true');
		startNudges();
	}

	bubble.addEventListener('click', openPanel);
	closeBtn.addEventListener('click', closePanel);

	function appendTyping() {
		const wrap = document.createElement('div');
		wrap.className = 'bubble bubble_ai';
		wrap.innerHTML = `<span class="typing_dots"><span></span><span></span><span></span></span>`;
		messages.appendChild(wrap);
		messages.scrollTop = messages.scrollHeight;
		return wrap;
	}

	function appendMessage(text, isUser) {
		const div = document.createElement('div');
		div.className = `bubble ${isUser ? 'bubble_user' : 'bubble_ai'}`;
		div.textContent = text;
		messages.appendChild(div);
		messages.scrollTop = messages.scrollHeight;
	}

	function shortCoachReply(text) {
		const tips = [
			"Bea apă și alege o gustare cu fructe. 🍎",
			"Super! Mișcarea de 15 minute ajută mult. 🚶",
			"Farfuria colorată e cheia echilibrului. 🎨",
			"Odihna bună susține energia. 😴",
			"Bravo pentru efort! Continuă pas cu pas. 🌟"
		];
		return tips[Math.floor(Math.random() * tips.length)];
	}

	async function callAIProvider(userText) {
		const cfg = window.AI_CONFIG || {};
		const hasKey = typeof cfg.apiKey === 'string' && cfg.apiKey.trim().length > 0;
		if (!hasKey) {
			// Offline fallback
			return shortCoachReply(userText);
		}

		const provider = (cfg.apiProvider || 'gemini').toLowerCase();
		if (provider === 'gemini') {
			// Google Gemini (Generative Language API) - text generation
			// Endpoint: POST /models/{model}:generateContent?key=API_KEY
			const url = `${cfg.apiBaseUrl}/models/${encodeURIComponent(cfg.model || 'gemini-1.5-flash')}:generateContent?key=${encodeURIComponent(cfg.apiKey)}`;
			const payload = {
				contents: [
					{
						role: 'user',
						parts: [
							{ text: `${cfg.masterPrompt ? cfg.masterPrompt + '\n\n' : ''}${userText}` }
						]
					}
				],
				safetySettings: [],
				generationConfig: { temperature: 0.7, maxOutputTokens: 120 }
			};

			const response = await fetch(url, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(payload)
			});
			if (!response.ok) throw new Error('Gemini request failed');
			const data = await response.json();
			const candidate = data?.candidates?.[0];
			const text = candidate?.content?.parts?.map(p => p?.text || '').join('').trim();
			return text || shortCoachReply(userText);
		}

		// Default fallback
		return shortCoachReply(userText);
	}

	async function handleAIResponse(userText) {
		const typing = appendTyping();
		try {
			const reply = await callAIProvider(userText);
			typing.remove();
			appendMessage(reply, false);
		} catch (err) {
			typing.remove();
			appendMessage(shortCoachReply(userText), false);
		}
	}

	function handleSend() {
		const val = (input.value || '').trim();
		if (!val) return;
		appendMessage(val, true);
		input.value = '';
		handleAIResponse(val);
	}

	send.addEventListener('click', handleSend);
	input.addEventListener('keydown', (e) => { if (e.key === 'Enter') handleSend(); });

	// Start nudges shortly after init
	setTimeout(startNudges, 3000);
}

// Auto init on each page (after config is available)
document.addEventListener('DOMContentLoaded', () => {
	// Basic guard to ensure config is at least an object
	window.AI_CONFIG = window.AI_CONFIG || {};
	createAIAssistant();
});


