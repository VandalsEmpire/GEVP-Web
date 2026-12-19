const sources={guia:'https://valedospomares.wordpress.com/2024/04/01/guia-de-estudo-do-marxismo-leninismo-maoismo-aportes-de-validez-universal-do-presidente-gonzalo-guia-oficial-do-grupo-de-estudos-vale-dos-pomares/',biblioteca:'https://valedospomares.wordpress.com/biblioteca/',dazibao:'https://archive.org/details/ogv_20261214'};
// Registros bibliográficos: inserir somente após conferência da fonte e dos direitos.
const guideRecords = typeof registrosGuia !== 'undefined' && Array.isArray(registrosGuia)
  ? registrosGuia : null;
const localRecords = typeof registrosLocais !== 'undefined' && Array.isArray(registrosLocais)
  ? registrosLocais : null;
const dazibaoRecords = typeof registrosDazibao !== 'undefined' && Array.isArray(registrosDazibao)
  ? registrosDazibao : null;
const partyCatalog = typeof catalogoPartidos !== 'undefined' && Array.isArray(catalogoPartidos.registros)
  ? catalogoPartidos : null;
const partyRecords = partyCatalog?.registros ?? null;
const collections=[['guia','I.','Guia de estudos','Referências do guia, organizadas por seção do PDF.'],['biblioteca','II.','Biblioteca','Publicações do grupo que não integram o guia.'],['apendices','III.','Apêndices documentais','Materiais externos, separados do documento original.'],['dazibao','IV.','Grande Dazibao','Textos do Grande Dazibao, com links às publicações originais e aos PDFs disponíveis no Internet Archive.'],['partidos','V.','Partidos e Organizações','Fontes documentais organizadas por organização e tema.']];
const appendixGroups = [
  { id: 'revisionismo-cubano', title: 'Revisionismo cubano' },
  { id: 'textos-de-dimitrov', title: 'Textos de Dimitrov' },
  { id: 'textos-chineses-variados', title:'Textos Variados da China'},
  { id: 'jacobinos', title:'Jacobinos'},
  { id: 'usa-maoismo', title:'Maoismo nos EUA'},
  { id: 'formacao-marxista', title: 'Formação marxista' },
  { id: 'maoismo-na-india', title: 'Maoísmo na Índia' },
  { id: 'marxismo-e-ciencia', title: 'Marxismo e Ciência' }
];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const searchableRecords = [...(guideRecords ?? []), ...(localRecords ?? []), ...(dazibaoRecords ?? []), ...(partyRecords ?? [])]
  .filter(record => typeof record?.titulo === 'string' && record.titulo.trim())
  .map(record => ({
    record,
    searchText: norm([record.titulo, record.autor, record.referencia, record.assunto, record.tema, record.organizacao, record.idioma].join(' '))
  }));
const records = searchableRecords.map(({ record }) => record);
const external=(url,label)=>{try{const u=new URL(url);if(!['https:','http:'].includes(u.protocol))return '';return `<a href="${esc(u.href)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`}catch{return ''}};
const downloadLink=(url,label)=>{
  const value=String(url??'').trim();
  if(/^https?:\/\//i.test(value)) return external(value,label);
  if(/^(?:\.\/)?[A-Za-z0-9._/-]+\.(?:pdf|zip|tex)$/i.test(value) && !value.split('/').includes('..'))
    return `<a href="${esc(value)}" download>${esc(label)} ↓</a>`;
  return '';
};
const view = document.querySelector('#view');
const search = document.querySelector('#search');
const searchInput = document.querySelector('#q');
const repository = document.querySelector('meta[name="github-repository"]').content.trim();
const issuesUrl = /^[a-z0-9-]+\/[a-z0-9_.-]+$/i.test(repository)
  && !repository.endsWith('/.') && !repository.endsWith('/..')
  ? 'https://github.com/' + repository + '/issues' : '';
if (issuesUrl) {
  const issuesLink = document.querySelector('#issues-link');
  issuesLink.href = issuesUrl;
  issuesLink.hidden = false;
}
const navigation = document.querySelectorAll('nav a');
const title=(k,t)=>`<span class="eyebrow">${k}</span><h1>${t}</h1>`;
function listing(items, heading = 'h2', options = {}) {
  if (!items.length) {
    return '<p class="empty small">Nenhum registro catalogado nesta seção até o momento.</p>';
  }
  return items.map(record => {
    const edition = record.edicao
      ? [record.edicao, record.edicaoStatus].filter(Boolean).join(' · ')
      : record.colecao === 'apendices' ? 'Adicionado posteriormente ao acervo' : '';
    const byline = [record.autor, record.ano, options.includeLanguage === false ? '' : record.idioma].filter(Boolean).join(' · ');
    const additionalLinks = Array.isArray(record.enderecosAdicionais)
      ? record.enderecosAdicionais : [];
    const links = [
      external(record.original, 'Endereço original'),
      downloadLink(record.download, record.downloadLabel || 'Baixar PDF'),
      downloadLink(record.individualPdf, 'Baixar PDF individual'),
      ...additionalLinks.map((url, index) =>
        external(url, 'Endereço adicional ' + (index + 1))),
      external(record.atualizado, 'Endereço atualizado')
    ].filter(Boolean);
    return `<article class="entry">
      <${heading}>${esc(record.titulo)}</${heading}>
      ${edition ? `<p class="small"><strong>${esc(edition)}</strong></p>` : ''}
      ${byline ? `<p class="small">${esc(byline)}</p>` : ''}
      ${record.referencia && record.referencia !== record.titulo
        ? `<p>${esc(record.referencia)}</p>` : ''}
      ${links.length ? `<ul class="entry-links">${links.map(link => `<li>${link}</li>`).join('')}</ul>` : ''}
      <p class="small">${[record.assunto, record.nota].filter(Boolean).map(esc).join(' · ')}</p>
    </article>`;
  }).join('');
}
function guideListing(items) {
  const sections = new Map();
  for (const record of items) {
    const section = record.secao || 'Outras referências do guia';
    if (!sections.has(section)) sections.set(section, []);
    sections.get(section).push(record);
  }
  return `<p class="small">${items.length} referências em ${sections.size} seções. Selecione uma seção para consultar suas referências.</p>`
    + [...sections].map(([section, entries]) => `<details class="guide-section">
      <summary>${esc(section)} <span class="section-count">(${entries.length})</span></summary>
      ${listing(entries, 'h2')}
    </details>`).join('');
}
function appendixPanel(title, count, content) {
  return `<details class="guide-section">
    <summary>${esc(title)} <span class="section-count">(${count})</span></summary>
    ${content}
  </details>`;
}

function appendixSubjects(entries) {
  const subjects = new Map();
  for (const record of entries) {
    const subject = typeof record.assunto === 'string' && record.assunto.trim() || 'Sem assunto';
    if (!subjects.has(subject)) subjects.set(subject, []);
    subjects.get(subject).push(record);
  }
  return [...subjects].map(([subject, items]) =>
    appendixPanel(subject, items.length, listing(items, 'h3'))).join('');
}

function appendixListing(items) {
  const groups = appendixGroups.map(({ id, title }) => {
    const entries = items.filter(record => record.grupo === id);
    const content = id === 'marxismo-e-ciencia' && entries.length
      ? appendixSubjects(entries)
      : listing(entries, 'h3');
    return appendixPanel(title, entries.length, content);
  }).join('');
  const ungrouped = items.filter(record => !appendixGroups.some(({ id }) => record.grupo === id));
  return groups + (ungrouped.length
    ? appendixPanel('Outros apêndices', ungrouped.length, listing(ungrouped, 'h3'))
    : '');
}

function partyLanguageListing(records, language, indexUrl, indexLabel) {
  const entries = records.filter(record => record.idioma === language);
  const themes = partyCatalog.temas.filter(theme => theme.idioma === language);
  const content = `<p class="small">${language === 'Inglês' ? 'Textos em inglês' : 'Textos em espanhol'}, mantidos no idioma da fonte. Cada ficha dá acesso ao HTML arquivado e ao PDF individual.</p>`
    + `<p>${external(indexUrl, indexLabel)}</p>`
    + themes.map(theme => {
      const themeEntries = entries.filter(record => record.grupo === theme.id);
      if (!themeEntries.length) return '';
      const originalIndex = theme.sourceUrl
        ? `<p class="small">${external(theme.sourceUrl, 'Índice original das partes')}</p>` : '';
      const textRecords = themeEntries.map(record => ({ ...record, download: '' }));
      return appendixPanel(theme.title, themeEntries.length,
        `<p><a class="download" href="${esc(theme.localpdf)}" download>Baixar caderno temático em PDF ↓</a></p>`
        + originalIndex + listing(textRecords, 'h3', { includeLanguage: false }));
    }).join('');
  return appendixPanel(language, entries.length, content);
}

function partiesListing(items) {
  const pcp = items.filter(record => record.organizacao === 'pcp-sl');
  const tkp = items.filter(record => record.organizacao === 'tkp-ml');
  const pcpContent = `<p class="note small">Seleção temática de documentos do espelho histórico, organizada por idioma. As capturas consultadas são de fevereiro de 1998. Os cadernos agrupam os textos por tema; cada registro também oferece seu PDF individual; as fontes LaTeX estão no pacote ZIP. A seleção é parcial e não constitui edição oficial.</p>`
    + `<p>${downloadLink(partyCatalog.fontesLaTeX, 'Baixar todas as fontes LaTeX (.zip)')}</p>`
    + partyLanguageListing(pcp, 'Espanhol', partyCatalog.indicePCPSL, 'Índice histórico em espanhol')
    + partyLanguageListing(pcp, 'Inglês', partyCatalog.indicePCPSLEnglish, 'English document index');
  const tkpContent = `<p class="small">Fontes institucionais identificadas com a sigla TKP/ML; os links levam aos sites em inglês e turco.</p>`
    + listing(tkp, 'h3');
  return appendixPanel('Partido Comunista del Perú — Sendero Luminoso (PCP-SL)', pcp.length, pcpContent)
    + appendixPanel('Türkiye Komünist Partisi / Marksist-Leninist (TKP/ML)', tkp.length, tkpContent);
}

function render() {
  const [, page, encodedQuery = ''] = /^([^?]*)(?:\?(.*))?$/.exec(location.hash.slice(1)) ?? [];
  const route = page || 'inicio';
  let query = encodedQuery;
  try {
    query = decodeURIComponent(encodedQuery);
  } catch {
    // Um endereço incompleto ainda pode ser mostrado e editado.
  }
  for (const link of navigation) {
    const active = link.hash === '#' + route;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }

  const collection = collections.find(([id]) => id === route);
  let html;
  if (route === 'inicio') {
    html = title('Biblioteca digital','Um acervo para consulta e preservação')+`<p class="intro">Uma proposta de organização documental que preserva o guia original e separa as publicações complementares.</p><div class="meta"><span>Guia · revisão recebida em novembro de 2026</span><span>Referências do guia disponíveis</span><span>Manutenção editorial independente</span></div><div class="columns"><section><h2>Coleções</h2>${collections.map(([id,n,t,d])=>`<div class="collection"><span class="roman">${n}</span><div><h3><a href="#${id}">${t}</a></h3><p>${d}</p></div></div>`).join('')}</section><aside><h2>Instrumentos de consulta</h2><ul class="index"><li><a href="#autores">Índice de autores</a></li><li><a href="#pesquisa?">Catálogo de referências</a></li><li><a href="#atualizacoes">Histórico de manutenção</a></li></ul><h2>Fontes originais</h2><p>${external(sources.guia,'Publicação do guia')}</p><p>${external(sources.biblioteca,'Biblioteca no WordPress')}</p></aside></div>`;
  } else if (collection) {
    const [id, number, name, description] = collection;
    const items = records.filter(record => record.colecao === id);
    const sourceLabel = id === 'dazibao' ? 'Coleção no Internet Archive' : 'Consultar publicação original';
    const sourceLink = sources[id] ? `<p>${external(sources[id], sourceLabel)}</p>` : '';
    html = title('Coleção ' + number, name) + `<p class="intro">${description}</p>` + sourceLink;
    if (id === 'guia') {
      html += '<p><a class="download" href="guia-de-estudos.pdf" download>Baixar a revisão do Guia em PDF ↓</a></p>';
      html += '<p><a href="guia-de-estudos-edicao-anterior.pdf" download>Baixar a edição anterior publicada no WordPress em PDF ↓</a></p>';
      if (guideRecords) {
        const previous = items.filter(record => record.edicaoStatus === 'Exclusivo da edição anterior');
        const current = items.filter(record => record.edicaoStatus !== 'Exclusivo da edição anterior');
        html += '<p class="note small">Edição em uso: revisão recebida em novembro de 2026 (91 páginas). A data indica o recebimento do PDF. As fichas marcadas como “Adicionado posteriormente” não constavam da versão anterior. Os endereços foram transcritos e não foram auditados.</p>'
          + guideListing(current);
        if (previous.length) {
          html += '<section class="appendix-group"><h2>Referências exclusivas da edição anterior</h2>'
            + '<p class="small">Estas fichas mantêm a página do PDF publicado no WordPress e também aparecem na pesquisa.</p>'
            + guideListing(previous) + '</section>';
        }
      }
    } else if (id === 'apendices') {
      html += appendixListing(items);
    } else if (id === 'partidos') {
      html += partyCatalog ? partiesListing(items) : '<p class="note small" role="status">Não foi possível carregar o catálogo de Partidos e Organizações.</p>';
    } else if (id === 'dazibao') {
      const pdfCount = items.filter(record => record.download).length;
      const withoutPdf = items.length - pdfCount;
      html += `<p class="small">${items.length} textos catalogados; ${pdfCount} PDFs disponíveis para baixar. ${withoutPdf ? `${withoutPdf} ficha mantém apenas o link da publicação original.` : ''}</p>`
        + listing(items);
    } else if (localRecords) {
      html += listing(items);
    }
  } else if (route === 'pesquisa') {
    searchInput.value = query;
    const term = norm(query.trim());
    const matches = searchableRecords.filter(({ searchText }) => searchText.includes(term));
    html = title('Catálogo', 'Pesquisa')
      + `<p class="small">${query ? 'Resultados para “' + esc(query) + '”' : 'Todos os registros'}</p>`
      + (matches.length ? listing(matches.map(({ record }) => record))
        : '<p class="empty small">Nenhuma referência encontrada.</p>');
  } else if (route === 'autores') {
    const authors = [...new Set(records.map(record =>
      typeof record.autor === 'string' ? record.autor.trim() : '').filter(Boolean))]
      .sort((a, b) => a.localeCompare(b, 'pt-BR'));
    html = title('Instrumentos de consulta', 'Índice de autores')
      + (authors.length ? `<ul class="index">${authors.map(author =>
        `<li><a href="#pesquisa?${encodeURIComponent(author)}">${esc(author)}</a></li>`).join('')}</ul>`
        : '<p>O índice será formado automaticamente conforme os registros forem cadastrados.</p>');
  } else if (route === 'atualizacoes') {
    html = title('Manutenção','Histórico de atualizações')+'<p>O Guia passou a usar a revisão recebida em dezembro de 2026, com 791 referências em 92 páginas. A edição anterior, disponibilizada no WordPress, tinha 794 referências em 90 páginas. As fichas identificam inclusões e atualizações. As 20 referências exclusivas da edição anterior foram mantidas no Guia e na pesquisa, com a página de origem. As publicações da Biblioteca vieram do índice do WordPress.</p>';
  } else if (route === 'sobre') {
    html = title('Informações editoriais','Sobre o acervo')+`<p>Projeto independente de preservação documental. A autoria do guia e das publicações permanece com seus respectivos responsáveis. Não representa uma edição oficial. Em caso de desejo de retirada de material, mandar via GitHub.</p><p>Fontes: ${external(sources.guia,'guia publicado em 2024')}, ${external(sources.biblioteca,'biblioteca original')}, ${external(sources.dazibao,'coleção do Grande Dazibao no Internet Archive')}, ${external('https://www.tkpml6.net/en/','site TKP/ML em inglês')} e ${external('https://www.tkpml6.net/yayinlar','índice de publicações TKP/ML em turco')}.</p>`;
    if (issuesUrl) {
      html += `<h2>Contribua com o acervo</h2>
        <ul class="index">
          <li>${external(issuesUrl + '/new?template=link-quebrado.yml', 'Relatar link quebrado')}</li>
          <li>${external(issuesUrl + '/new?template=sugestao-de-livro.yml', 'Sugerir livro ou publicação')}</li>
        </ul>`;
    }
  } else {
    html = title('Navegação', 'Página não encontrada') + '<p><a href="#inicio">Voltar ao início</a></p>';
  }

  const usesBothCatalogs = route === 'pesquisa' || route === 'autores';
  const notices = [];
  if (!guideRecords && (usesBothCatalogs || route === 'guia')) {
    notices.push('Não foi possível carregar as referências do Guia de estudos.');
  }
  if (!localRecords && (usesBothCatalogs || route === 'biblioteca' || route === 'apendices')) {
    notices.push('Não foi possível carregar o catálogo da Biblioteca e dos Apêndices.');
  }
  if (!dazibaoRecords && (usesBothCatalogs || route === 'dazibao')) {
    notices.push('Não foi possível carregar o catálogo do Grande Dazibao.');
  }
  if (!partyRecords && (usesBothCatalogs || route === 'partidos')) {
    notices.push('Não foi possível carregar o catálogo de Partidos e Organizações.');
  }
  view.innerHTML = html + notices.map(message => `<p class="note small" role="status">${message}</p>`).join('');
  document.title = route === 'inicio' ? 'Vale dos Pomares'
    : view.querySelector('h1').textContent + ' — Vale dos Pomares';
}

function renderNavigation() {
  render();
  const heading = view.querySelector('h1');
  heading.tabIndex = -1;
  heading.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

search.addEventListener('submit', event => {
  event.preventDefault();
  const hash = '#pesquisa?' + encodeURIComponent(searchInput.value.trim());
  if (location.hash === hash) renderNavigation();
  else location.hash = hash;
});
window.addEventListener('hashchange', renderNavigation);

if (location.hash === '#main') history.replaceState(null, '', '#inicio');
document.querySelector('.skip').addEventListener('click', event => {
  event.preventDefault();
  document.querySelector('#main').focus();
});
render();
