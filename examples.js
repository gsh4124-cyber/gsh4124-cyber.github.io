// Only fixed, published samples are read. Personal inputs stay out of the URL.
(() => {
  const {field, factor, values} = document.currentScript.dataset;
  const input = document.getElementById(field);
  const samples = new Map(values.split(',').map(value => ['#example-' + value, Number(value) * Number(factor)]));
  function apply(sample) {
    if (!samples.has(sample)) return;
    const value = samples.get(sample);
    input.value = input.classList.contains('money') ? value.toLocaleString('ko-KR') : String(value);
    input.dispatchEvent(new Event('input', {bubbles:true}));
    input.focus({preventScroll:true});
    input.scrollIntoView({block:'center'});
  }
  document.querySelectorAll('a[href^="#example-"]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      apply(link.hash);
    });
  });
  window.addEventListener('hashchange', () => apply(location.hash));
  window.addEventListener('DOMContentLoaded', () => apply(location.hash));
})();
