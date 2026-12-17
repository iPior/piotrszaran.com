export function archiveIndex() {
  const list = document.querySelector<HTMLElement>('[data-archive]')!;
  const rows = new Map([...list.querySelectorAll('a')].map(row => [row.dataset.slug!, row]));
  const filters = [...document.querySelectorAll<HTMLButtonElement>('[data-group]')];
  const search = document.querySelector<HTMLInputElement>('input[type=search]')!;
  const count = document.querySelector('[role=status]')!;
  const empty = document.querySelector<HTMLElement>('.empty')!;
  const pager = document.querySelector<HTMLElement>('.options nav')!;
  const [prev, next] = pager.querySelectorAll('button');


  const url = new URL(location.href);
  let group = filters.find(button => button.dataset.group === url.searchParams.get('group')) ?? filters[0];
  let page = Math.max(1, parseInt(url.searchParams.get('page') ?? '', 10) || 1);
  search.value = url.searchParams.get('q') ?? '';

  function render() {
    const terms = search.value.toLowerCase().split(/\s+/).filter(Boolean);
    const matches = group.dataset.items!.split(' ')
      .map(slug => rows.get(slug))
      .filter((row): row is HTMLAnchorElement =>
        !!row && terms.every(term => term.startsWith('#') && row.dataset.tags
          ? row.dataset.tags.split(' ').includes(term.slice(1))
          : row.dataset.keywords!.includes(term)));
    const pageSize = group.dataset.group === 'featured' ? Math.max(1, matches.length) : 5;
    const pages = Math.max(1, Math.ceil(matches.length / pageSize));
    page = Math.min(pages, Math.max(1, page));
    const offset = (page - 1) * pageSize;
    const visible = matches.slice(offset, offset + pageSize);

    for (const button of filters) button.setAttribute('aria-pressed', String(button === group));
    for (const row of rows.values()) row.hidden = true;
    for (const row of visible) row.hidden = false;
    list.prepend(...visible);
    count.textContent = `${matches.length} ${list.dataset.archive}${matches.length === 1 ? '' : 's'}`;
    empty.hidden = matches.length !== 0;
    pager.hidden = pages <= 1;
    pager.querySelector('span')!.textContent = `${page} / ${pages}`;
    prev.disabled = page === 1;
    next.disabled = page === pages;

    // Keep the collection intact across reloads and browser history navigation.
    url.search = '';
    if (group !== filters[0]) url.searchParams.set('group', group.dataset.group!);
    if (search.value) url.searchParams.set('q', search.value);
    if (page > 1) url.searchParams.set('page', String(page));
    if (location.href !== url.href) history.replaceState(history.state, '', url);
  }

  function changePage(delta: number) {
    page += delta;
    render();
    list.querySelector<HTMLAnchorElement>('a:not([hidden])')?.focus({ preventScroll: true });
    list.scrollIntoView({ block: 'nearest' });
  }

  prev.onclick = () => changePage(-1);
  next.onclick = () => changePage(1);
  for (const button of filters) {
    button.onclick = () => {
      group = button;
      page = 1;
      render();
    };
  }
  // Typing from the initial selection searches the whole archive.
  search.oninput = () => {
    if (group.dataset.group === 'featured' && search.value.trim()) {
      group = filters.find(button => button.dataset.group === 'all')!;
    }
    page = 1;
    render();
  };
  search.onkeydown = event => {
    if (event.key === 'Enter') list.querySelector<HTMLAnchorElement>('a:not([hidden])')?.click();
    if (event.key === 'Escape' && !search.value) search.blur();
  };
  empty.querySelector('button')!.onclick = () => {
    search.value = '';
    group = filters[0];
    page = 1;
    render();
    search.focus();
  };
  render();
  document.querySelectorAll<HTMLElement>('.filters, .tools, .options').forEach(el => el.hidden = false);
}
