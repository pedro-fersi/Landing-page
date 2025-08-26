const yearEl = document.getElementById('year');
yearEl.textContent = new Date().getFullYear();


const form = document.getElementById('leadForm');
const statusEl = document.getElementById('formStatus');


form.addEventListener('submit', function (e) {
e.preventDefault();
const data = Object.fromEntries(new FormData(form).entries());


// Validação simples
const invalid = Object.entries(data).some(([k, v]) => !v || String(v).trim() === '');
if (invalid) {
statusEl.textContent = 'Por favor, preencha todos os campos.';
statusEl.style.color = 'var(--warn)';
return;
}


// Simula envio
statusEl.textContent = 'Enviando…';
statusEl.style.color = 'var(--muted)';


setTimeout(() => {
statusEl.textContent = 'Recebido! Retornaremos com o diagnóstico em até 24h úteis.';
statusEl.style.color = 'var(--ok)';
form.reset();
}, 900);
});