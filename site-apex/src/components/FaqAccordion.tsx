import { Accordion } from '@ds';

export interface FaqItem { title: string; content: string; meta?: string; link?: { label: string; href: string } }

/** Largura máxima do texto das respostas: cerca de 70 caracteres por linha (a unidade ch usa o zero, que é mais largo que a letra média), dentro da faixa confortável de leitura de 45 a 75. */
const MEASURE = { maxWidth: '58ch' } as const;

/** Acordeão do FAQ. Itens com `link` ganham um link sublinhado ao fim da resposta. */
export default function FaqAccordion({ items, headingLevel = 3, defaultOpen = [0] }: { items: FaqItem[]; headingLevel?: 2 | 3 | 4 | 5 | 6; defaultOpen?: number[] }) {
  const mapped = items.map((i) => ({
    title: i.title,
    meta: i.meta,
    content: <div style={MEASURE}>{i.link ? (
      <>
        {i.content}{' '}
        <a href={i.link.href} style={{ color: 'var(--faq-link, var(--color-brand-400))', textDecoration: 'underline', textUnderlineOffset: '0.2em' }}>{i.link.label}</a>
      </>
    ) : i.content.includes('\n') ? (
      // Respostas com mais de um parágrafo: uma linha em branco entre eles
      <>
        {i.content.split('\n').map((t, n) => (
          <p key={n} style={{ margin: n === 0 ? 0 : 'var(--spacing-sm) 0 0' }}>{t}</p>
        ))}
      </>
    ) : i.content}</div>,
  }));
  return <Accordion items={mapped} headingLevel={headingLevel} defaultOpenIndex={defaultOpen} />;
}
