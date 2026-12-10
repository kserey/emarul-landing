document.addEventListener('DOMContentLoaded', () => {
  // 1. Botón para copiar el correo institucional al portapapeles
  const btnCopiar = document.getElementById('btnCopiarCorreo');
  const badgeCopiado = document.getElementById('badgeCopiado');

  if (btnCopiar && badgeCopiado) {
    btnCopiar.addEventListener('click', () => {
      const email = btnCopiar.getAttribute('data-email');
      navigator.clipboard.writeText(email).then(() => {
        badgeCopiado.textContent = '¡Copiado!';
        badgeCopiado.classList.remove('bg-dark');
        badgeCopiado.classList.add('bg-success');

        setTimeout(() => {
          badgeCopiado.textContent = 'Copiar';
          badgeCopiado.classList.remove('bg-success');
          badgeCopiado.classList.add('bg-dark');
        }, 2200);
      });
    });
  }

  // 2. Cerrar menú hamburguesa en móvil al hacer clic en un enlace
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link, .navbar-nav .btn');
  const menuCollapse = document.getElementById('menuPrincipal');

  if (menuCollapse) {
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (menuCollapse.classList.contains('show')) {
          const bsCollapse = bootstrap.Collapse.getInstance(menuCollapse);
          if (bsCollapse) bsCollapse.hide();
        }
      });
    });
  }
});