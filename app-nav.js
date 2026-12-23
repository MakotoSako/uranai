(function () {
  const path = decodeURIComponent(location.pathname);
  const isSubPage = /星読み|どうぶつ|夢診断|九星|姓名|手相|帝王|ゲッターズ|六星|四柱|タロット|おみくじ/.test(path);
  if (!isSubPage) return;

  const isTarot = path.includes('タロット');
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.innerHTML = '🔮 ルーレットへ';
  Object.assign(btn.style, {
    position: 'fixed',
    bottom: isTarot
      ? 'calc(76px + env(safe-area-inset-bottom, 0px))'
      : 'calc(16px + env(safe-area-inset-bottom, 0px))',
    left: '14px',
    zIndex: '9999',
    padding: '10px 16px',
    borderRadius: '999px',
    border: '1.5px solid rgba(253, 224, 71, 0.75)',
    background: 'rgba(13, 10, 31, 0.92)',
    color: '#fde68a',
    fontSize: '13px',
    fontWeight: '700',
    fontFamily: 'sans-serif',
    boxShadow: '0 4px 16px rgba(0, 0, 0, 0.55)',
    backdropFilter: 'blur(6px)',
    cursor: 'pointer'
  });

  btn.addEventListener('click', () => {
    window.location.href = './index.html';
  });

  document.addEventListener('DOMContentLoaded', () => {
    document.body.appendChild(btn);
  });
})();
