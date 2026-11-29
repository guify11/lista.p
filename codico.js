const darkMedia = window.matchMedia('(prefers-color-scheme: dark)');
const metaTheme = document.getElementById('meta-theme-color');

function syncThemeColor(e) {
  metaTheme.setAttribute('content', e.matches ? '#1A1210' : '#9C4228');
}
syncThemeColor(darkMedia);
darkMedia.addEventListener('change', syncThemeColor);

const navItems = document.querySelectorAll('.nav-pill, .bottom-nav-item');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    let current = 'inicio';
    sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 160) {
      current = sec.getAttribute('id');
    }
    });
    navItems.forEach(item => {
      const href = item.getAttribute('href').replace('#', '');
      item.classList.toggle('active', href === current);
    });
}, { passive: true });

function topscreto(){
    alert("tu foste rickrolado :p")
    console.info("o usuario roi rickrolado")
    console.log("a redirecionar para o youtube")
    window.open("https://youtu.be/xvFZjo5PgG0", "_blank", "noopener,noreferrer")
}
function trackContact(tipo_contacto, pessoa){
  gtag('event', 'Contacto', {
    'Destinatario': pessoa,
    'tipo_contacto': tipo_contacto
  });
}

const RedesLink = {
  'instagram.com': 'Instagram',
  'youtube.com': 'YouTube',
  'youtu.be': 'YouTube',
  'tiktok.com': 'TikTok',
  'discord.com': 'Discord',
  'wa.me': 'WhatsApp'
};

document.addEventListener('click', (event) => {
  if (!(event.target instanceof Element)) return;

  const link = event.target.closest('a[href]');
  if (!link) return;

  const hostname = new URL(link.href, window.location.href).hostname.replace(/^www\./, '');
  const network = RedesLink[hostname];
  if (!network) return;

  gtag('event', 'Redes_Acesso', {
    social_network: network,
    link_url: link.href,
    link_text: link.textContent.trim() || link.getAttribute('aria-label') || network
  });
});
