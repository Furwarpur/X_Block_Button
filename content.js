async function waitFor(getElement) {
  for (let i = 0; i < 20; i++) {
    const element = getElement();

    if (element) return element;

    await new Promise(resolve => setTimeout(resolve, 100));
  }
}

function addButtons() {
  const menus = document.querySelectorAll(
    'article button[aria-label="もっと見る"]:not([data-added])'
  );

  menus.forEach(more => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'block-button';
    button.title = 'block';
    button.setAttribute('aria-label', button.title);

    button.onclick = async event => {
      event.stopPropagation();
      more.click();
      
      const blockItem = await waitFor(() =>
        [...document.querySelectorAll('[role="menuitem"]')]
        .find(item => item.textContent.endsWith('さんをブロック'))
      );

      if (!blockItem) return;

      blockItem.click();
      const confirmButton = await waitFor(() =>
        [...document.querySelectorAll('button')]
        .find(button => button.textContent.trim() === 'ブロック')
      );

      confirmButton?.click();
    };

    more.before(button);
    more.dataset.added = 'true';
  });
}

new MutationObserver(addButtons).observe(document.body, {
  childList: true,
  subtree: true
});

addButtons();
