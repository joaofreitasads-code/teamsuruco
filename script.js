// Coloque o WhatsApp com DDI e DDD, só números (ex.: 5511999999999).
// Vazio: a mensagem é copiada e o direct do Instagram é aberto.
const WHATSAPP = '';

document.getElementById('form').addEventListener('submit', async e => {
  e.preventDefault();
  const msg = 'Pré-seleção Team Suruco\n' +
    [...new FormData(e.target)].map(([k, v]) => `${k}: ${v || '-'}`).join('\n');
  if (WHATSAPP) {
    location.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
    return;
  }
  const aviso = document.getElementById('aviso');
  try {
    await navigator.clipboard.writeText(msg);
    aviso.textContent = 'Respostas copiadas. Cole no direct do Instagram: ';
  } catch {
    aviso.textContent = `Copie o texto abaixo e envie no direct:\n${msg}\n`;
  }
  const a = document.createElement('a');
  a.href = 'https://ig.me/m/_suruco'; a.target = '_blank'; a.rel = 'noopener';
  a.textContent = 'abrir direct';
  aviso.append(a);
});

// Botões dos planos levam ao formulário já com o plano escolhido.
document.querySelectorAll('#planos article').forEach(card => {
  const btn = card.querySelector('a.btn');
  btn.href = '#pre'; btn.removeAttribute('target');
  btn.addEventListener('click', () => {
    document.querySelector('[name=Plano]').value = card.querySelector('h3').textContent;
  });
});
