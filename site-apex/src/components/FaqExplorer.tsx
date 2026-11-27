import { useEffect, useMemo, useState } from 'react';
import { Button, Dropdown, EmptyState, SearchInput } from '@ds';
import FaqAccordion from './FaqAccordion';
import styles from './FaqExplorer.module.css';
import type { FaqGroup } from '../data/faq';

/** Sem acento e em minúsculas, para a busca ignorar acentos e caixa. */
const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const stripNumber = (title: string) => title.replace(/^\d+\.\s*/, '');
const countLabel = (n: number) => (n === 1 ? '1 pergunta' : `${n} perguntas`);

const Icon = ({ name, className }: { name: string; className?: string }) => (
  <span className={`material-symbols-outlined ${className ?? ''}`} aria-hidden="true">{name}</span>
);

/**
 * Central de ajuda: faixa de título com busca global, categorias numa lateral (no celular, um seletor) e as perguntas
 * da categoria escolhida em acordeão. A busca varre todas as categorias e mostra a categoria de cada resultado.
 * A categoria fica na URL (?categoria=financeiro); o botão "voltar" do navegador funciona.
 */
export default function FaqExplorer({ groups }: { groups: FaqGroup[] }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string | null>(null);

  const readUrl = () => {
    const p = new URLSearchParams(window.location.search);
    const c = p.get('categoria');
    setCategory(c && groups.some((g) => g.slug === c) ? c : null);
  };

  useEffect(() => {
    readUrl();
    window.addEventListener('popstate', readUrl);
    return () => window.removeEventListener('popstate', readUrl);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** Atualiza a URL (sem recarregar). push: guarda no histórico, para o "voltar" voltar à categoria anterior. */
  const syncUrl = (c: string | null, push: boolean) => {
    try {
      const url = new URL(window.location.href);
      if (c) url.searchParams.set('categoria', c); else url.searchParams.delete('categoria');
      window.history[push ? 'pushState' : 'replaceState'](null, '', url);
    } catch { /* sem histórico: a navegação continua funcionando, só sem URL */ }
  };

  const categories = groups;
  const current = categories.find((g) => g.slug === category) ?? categories[0] ?? null;

  const chooseCategory = (slug: string) => {
    setCategory(slug);
    setQuery(''); // escolher uma categoria sai da busca e mostra as perguntas dela
    syncUrl(slug, true);
  };

  const q = norm(query.trim());
  const searching = q.length > 0;

  // Busca global: todas as categorias; a categoria de cada pergunta aparece ao lado do título
  const results = useMemo(() => {
    if (!searching) return [];
    return categories.flatMap((g) =>
      g.items
        .filter((i) => norm(i.title).includes(q) || norm(i.content).includes(q))
        .map((i) => ({ ...i, meta: stripNumber(g.title) })),
    );
  }, [categories, q, searching]);

  const options = categories.map((g) => ({
    value: g.slug,
    label: stripNumber(g.title),
    description: countLabel(g.items.length),
    leading: <Icon name={g.icon} className={styles.optionIcon} />,
  }));

  return (
    <>
      {/* Faixa escura do topo: rótulo, título, apoio e busca global */}
      <section className={`wrap ${styles.top}`} aria-labelledby="faq-titulo">
        <p className={styles.kicker}>Perguntas frequentes</p>
        <div className={styles.copy}>
          <h1 className={styles.title} id="faq-titulo">Como podemos ajudar?</h1>
          <p className={styles.lead}>Busque por uma palavra ou navegue pelas categorias para encontrar sua resposta.</p>
        </div>
        <div className={styles.search}>
          <SearchInput
            aria-label="Buscar nas perguntas frequentes"
            placeholder="Buscar pergunta"
            value={query}
            onChange={setQuery}
          />
        </div>
      </section>

      {/* Categorias e perguntas ficam sobre fundo claro, como na página de busca de eventos (tema claro só nesta área) */}
      <section className={styles.list} data-theme="light" aria-label="Perguntas e respostas">
        <div className="wrap">
          <div className={styles.layout}>
            {/* Desktop: categorias numa lateral */}
            <nav className={styles.sidebar} aria-label="Categorias">
              <div className={styles.sideInner}>
              <ul className={styles.sideList}>
                {categories.map((g) => {
                  const active = !searching && current?.slug === g.slug;
                  return (
                    <li key={g.slug}>
                      <button
                        type="button"
                        className={styles.sideItem}
                        aria-current={active ? 'true' : undefined}
                        onClick={() => chooseCategory(g.slug)}
                      >
                        <Icon name={g.icon} className={styles.sideIcon} />
                        <span className={styles.sideTitle}>{stripNumber(g.title)}</span>
                        <span className={styles.sideCount}>{g.items.length}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              </div>
            </nav>

            {/* Celular: seletor compacto de categorias, com os mesmos ícones */}
            {current && (
              <div className={styles.picker}>
                <Dropdown
                  aria-label="Categoria"
                  label="Categoria"
                  options={options}
                  value={current.slug}
                  onChange={chooseCategory}
                />
              </div>
            )}

            <div className={styles.main}>
              {searching ? (
                <section aria-labelledby="faq-resultados">
                  <h2 className={styles.mainTitle} id="faq-resultados">Resultados da busca</h2>
                  <p className={styles.status} role="status" aria-live="polite">{countLabel(results.length)} para “{query.trim()}”</p>
                  {results.length === 0 ? (
                    <EmptyState compact title="Nenhuma pergunta encontrada" description="Tente outras palavras." />
                  ) : (
                    <FaqAccordion key={q} items={results} headingLevel={3} defaultOpen={[]} />
                  )}
                </section>
              ) : current ? (
                <section aria-labelledby="faq-categoria">
                  <h2 className={styles.mainTitle} id="faq-categoria">{stripNumber(current.title)}</h2>
                  <p className={styles.status}>{countLabel(current.items.length)}</p>
                  {/* key: ao trocar de categoria ou filtro, o acordeão recomeça com tudo fechado */}
                  <FaqAccordion key={current.slug} items={current.items} headingLevel={3} defaultOpen={[]} />
                </section>
              ) : (
                <EmptyState compact title="Nenhuma pergunta encontrada" />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Convite final em gray-800 */}
      <section className={styles.more} data-theme="dark" aria-label="Fale com a nossa equipe">
        <div className={`wrap ${styles.moreInner}`}>
          <p>Não encontrou o que procurava? Fale com a nossa equipe.</p>
          <Button href="/#demonstracao">Solicitar demonstração</Button>
        </div>
      </section>
    </>
  );
}
