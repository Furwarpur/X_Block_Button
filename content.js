async function waitFor(getElement) {
  for (let i = 0; i < 20; i++) {
    const element = getElement();

    if (element) return element;

    await new Promise(resolve => setTimeout(resolve, 100));
  }

  return null;
}

function addButtons() {
  const menus = document.querySelectorAll(
    'article button[aria-label="もっと見る"]'
  );

  menus.forEach(more => {
    if (more.dataset.added) return;

    const button = document.createElement('button');
    button.textContent = '🚫';

    button.style.position = 'relative';
    button.style.zIndex = '10';
    button.style.cursor = 'pointer';

    button.addEventListener('click', async (event) => {
      event.stopPropagation();

      // メニューを開く
      more.click();

      // ブロック項目を探す
      const blockItem = await waitFor(() =>
        Array.from(document.querySelectorAll('[role="menuitem"]'))
        .find(item => item.textContent.endsWith('さんをブロック'))
      );

      if (!blockItem) return;

      // 確認画面を開く
      blockItem.click();
      const confirmButton = await waitFor(() =>
        Array.from(document.querySelectorAll('button'))
        .find(button => button.textContent.trim() === 'ブロック')
      );

      if (!confirmButton) return;

      confirmButton.click();
    });

    more.before(button);
    more.dataset.added = 'true';
  });
}

const observer = new MutationObserver(addButtons);

observer.observe(document.body, {
  childList: true,
  subtree: true
});

addButtons();