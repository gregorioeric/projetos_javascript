// assets/js/script.js
(() => {
  const appRoot = document.getElementById('app-root');
  const openLoginBtn = document.getElementById('btn-open-login');
  const openRegisterBtn = document.getElementById('btn-open-register');
  const modalLogin = document.getElementById('modal-login');
  const modalRegister = document.getElementById('modal-register');

  let lastOpener = null; // quem abriu o modal (pra restaurar foco depois)

  function openModal(modal, opener) {
    lastOpener = opener || document.activeElement;
    modal.classList.remove('hide');
    document.body.classList.add('modal-open');

    // "inert" (se suportado) para bloquear interação no fundo
    if ('inert' in HTMLElement.prototype) appRoot.inert = true;
    appRoot.setAttribute('aria-hidden', 'true');

    // foca no conteúdo do modal
    const content = modal.querySelector('.modal__content');
    content.focus();

    // Esc
    modal.addEventListener('keydown', handleEsc);
    // Trap de foco
    modal.addEventListener('keydown', trapFocus);
    // Clique em backdrop ou botões com data-close
    modal.addEventListener('click', handleCloseClicks, { capture: true });
  }

  function closeModal(modal) {
    modal.classList.add('hide');
    document.body.classList.remove('modal-open');

    if ('inert' in HTMLElement.prototype) appRoot.inert = false;
    appRoot.removeAttribute('aria-hidden');

    modal.removeEventListener('keydown', handleEsc);
    modal.removeEventListener('keydown', trapFocus);
    modal.removeEventListener('click', handleCloseClicks, { capture: true });

    // restaura o foco
    if (lastOpener) lastOpener.focus();
  }

  function handleEsc(e) {
    if (e.key === 'Escape' || e.key === 'Esc') {
      const modal = e.currentTarget.closest('.modal');
      closeModal(modal);
    }
  }

  function handleCloseClicks(e) {
    const isBackdrop = e.target.matches('.modal__backdrop');
    const isClose = e.target.closest('[data-close="true"]');
    if (isBackdrop || isClose) {
      const modal = e.currentTarget;
      closeModal(modal);
    }
  }

  function trapFocus(e) {
    if (e.key !== 'Tab') return;
    const modal = e.currentTarget;
    const focusables = modal.querySelectorAll(
      'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
    );
    const list = Array.from(focusables).filter(el => el.offsetParent !== null);
    if (!list.length) return;

    const first = list[0];
    const last = list[list.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault(); last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault(); first.focus();
    }
  }

  // Aberturas
  openLoginBtn.addEventListener('click', () => openModal(modalLogin, openLoginBtn));
  openRegisterBtn.addEventListener('click', () => openModal(modalRegister, openRegisterBtn));

  // Submits (exemplo simples — plugar validações reais aqui)
  document.getElementById('form-login').addEventListener('submit', (e) => {
    e.preventDefault();
    // validar/enviar...
    closeModal(modalLogin);
  });

  document.getElementById('form-register').addEventListener('submit', (e) => {
    e.preventDefault();
    // validar/enviar...
    closeModal(modalRegister);
  });
})();
