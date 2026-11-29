import { useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, CalendarBlank } from '@phosphor-icons/react';
import { useApp } from '../context/AppContext';
import { sanitizeArticleHtml } from '../lib/sanitizeHtml';
import { MotionCard, useGsapAnimations } from '../components/MotionPrimitives';

export function NewsDetailPage() {
  const { slug } = useParams();
  const { news } = useApp();
  const articleRef = useRef<HTMLElement>(null);

  useGsapAnimations(articleRef, [slug]);

  const article = news.find((n) => n.slug === slug) ?? news[0];
  const others = news
    .filter((n) => n.id !== article?.id && n.status === 'Terbit Publik')
    .slice(0, 2);

  if (!article) {
    return (
      <div className="mx-auto max-w-[920px] px-6 py-20 text-center">
        <p className="text-[16px] font-semibold text-[#0D0D0F]">Artikel tidak ditemukan.</p>
        <Link
          to="/"
          className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand-primary hover:underline"
        >
          <ArrowLeft size={14} />
          <span>Kembali ke Beranda</span>
        </Link>
      </div>
    );
  }

  return (
    <article ref={articleRef} className="mx-auto max-w-[920px] px-6 py-14">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#52525B] hover:text-[#0D0D0F]"
      >
        <ArrowLeft size={14} />
        <span>Kembali ke Beranda</span>
      </Link>

      <div data-gsap="hero-item" className="mt-8">
        <p className="text-[12px] font-semibold uppercase text-brand-primary">
          {article.category} · {article.department}
        </p>
        <h1 className="mt-3 text-[32px] leading-[1.15] font-semibold text-[#0D0D0F] sm:text-[44px]">
          {article.title}
        </h1>
        <div className="mt-5 flex flex-wrap items-center gap-4 text-[13px] text-[#52525B]">
          <span className="inline-flex items-center gap-1.5">
            <CalendarBlank size={15} />
            {article.date}
          </span>
          <span>·</span>
          <span>{article.author}</span>
        </div>
      </div>

      <div data-gsap="reveal" className="mt-8 overflow-hidden rounded-[20px] border border-[#E4E4E7] bg-[#0E0E10]">
        <img
          data-gsap="parallax"
          src={article.coverUrl || '/images/kabinet.jpeg'}
          alt={article.title}
          className="h-[320px] w-full object-cover will-change-transform sm:h-[420px]"
        />
      </div>

      {article.contentHtml ? (
        <div
          className="article-prose mt-10"
          dangerouslySetInnerHTML={{ __html: sanitizeArticleHtml(article.contentHtml) }}
        />
      ) : (
        <div className="article-prose mt-10">
          {article.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}

          {article.quote && (
            <blockquote>
              <p>“{article.quote}”</p>
              {article.quoteAuthor && <footer>— {article.quoteAuthor}</footer>}
            </blockquote>
          )}
        </div>
      )}

      {others.length > 0 && (
        <div className="mt-16 border-t border-[#E4E4E7] pt-10">
          <h2 className="text-[20px] font-semibold text-[#0D0D0F]">Berita Lainnya</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {others.map((item, idx) => (
              <MotionCard key={item.id} delay={idx * 0.07} className="h-full">
                <Link
                  to={`/berita/${item.slug}`}
                  className="group block h-full rounded-2xl border border-[#E4E4E7] bg-[#F5F5F5] p-5 transition-colors hover:bg-white hover:shadow-md hover:shadow-black/[0.04]"
                >
                  <p className="text-[11px] font-semibold uppercase text-brand-primary">
                    {item.category} · {item.date}
                  </p>
                  <h3 className="mt-1.5 text-[16px] font-semibold text-[#0D0D0F] group-hover:text-brand-primary">
                    {item.title}
                  </h3>
                  <span className="mt-3 inline-flex items-center gap-1 text-[12px] font-medium text-[#52525B]">
                    Baca artikel <ArrowUpRight size={13} />
                  </span>
                </Link>
              </MotionCard>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
