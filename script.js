// WhatsApp com DDI e DDD, só números.
const WHATSAPP = '5551983552991';

document.getElementById('form').addEventListener('submit', e => {
  e.preventDefault();
  const msg = 'Pré-seleção Team Suruco\n' +
    [...new FormData(e.target)].map(([k, v]) => `${k}: ${v || '-'}`).join('\n');
  location.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
});
