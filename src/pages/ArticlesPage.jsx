import React, { useState } from 'react';
import { Search, Clock, ArrowUpRight, BookOpen } from 'lucide-react';
import { articlesList } from '../data/siteData';
import { ArticleModal } from '../components/ArticleModal';
import { CtaBanner } from '../components/CtaBanner';

const articleCategories = [
  'All Articles',
  'Cinematography',
  'Brand Strategy',
  'Content Creators',
  'Event Coverage',
  'Post-Production',
];

export function ArticlesPage() {
  const [selectedCategory, setSelectedCategory] = useState('All Articles');
  const [query, setQuery] = useState('');
  const [activeArticle, setActiveArticle] = useState(null);

  const filtered = articlesList.filter((art) => {
    const matchCategory =
      selectedCategory === 'All Articles' || art.category === selectedCategory;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      art.title.toLowerCase().includes(q) ||
      art.excerpt.toLowerCase().includes(q) ||
      art.author.toLowerCase().includes(q);
    return matchCategory && matchQuery;
  });

  const featured = filtered[0];
  const rest = filtered.slice(1);

  return (
    <div className="pt-20">
      {/* Intro */}
      <section className="mx-auto max-w-7xl px-5 pb-10 pt-16 sm:px-8 sm:pt-24">
        <div className="flex items-center gap-3">
          <span className="font-mono-tech text-xs font-semibold text-[#7c8781]">06</span>
          <span className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#14f14c] uppercase">
            SHOOTIX Journal &amp; Articles
          </span>
        </div>

        <h1 className="font-display mt-5 max-w-4xl text-4xl font-bold leading-[1.0] text-[#f4f6f5] sm:text-6xl lg:text-7xl">
          Craft notes, insights &amp; lessons from set.
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#a3aca7] sm:text-lg">
          Perspectives from Chaudhary, Abhishek Mishra, and the SHOOTIX crew on commercial cinematography, creator production systems, lighting physics, and brand storytelling since 2021.
        </p>
        <div className="mt-10 h-px w-full bg-white/10" />
      </section>

      {/* Filter & Search Bar */}
      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="flex flex-wrap gap-2">
            {articleCategories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-md px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                    active
                      ? 'bg-[#14f14c] text-[#050606]'
                      : 'border border-white/12 bg-white/[0.03] text-[#a3aca7] hover:text-[#f4f6f5]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7c8781]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles or authors..."
              aria-label="Search articles"
              className="w-full rounded-lg border border-white/15 bg-[#0b0e0c] py-2.5 pl-10 pr-4 text-sm text-[#f4f6f5] placeholder-[#6b7570] transition focus:border-[#14f14c] focus:outline-none"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-[#0b0e0c] p-12 text-center">
            <BookOpen className="mx-auto h-8 w-8 text-[#14f14c]" />
            <h2 className="font-display mt-4 text-xl font-bold text-[#f4f6f5]">
              No matching articles found
            </h2>
            <p className="mt-2 text-sm text-[#9aa39e]">
              Try resetting your category filter or search keyword.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All Articles');
                setQuery('');
              }}
              className="mt-5 rounded-md bg-[#14f14c] px-4 py-2 text-xs font-bold text-[#050606] uppercase cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="space-y-10">
            {/* Featured Lead Article */}
            {featured && (
              <article className="group overflow-hidden rounded-3xl border border-white/10 bg-[#0b0e0c] transition-all duration-300 hover:border-[#14f14c]/45">
                <div className="grid lg:grid-cols-[1.15fr_1fr]">
                  <button
                    type="button"
                    onClick={() => setActiveArticle(featured)}
                    className="relative aspect-[16/10] w-full overflow-hidden text-left lg:aspect-auto lg:min-h-[380px] cursor-pointer"
                  >
                    <img
                      src={featured.coverImage}
                      alt={featured.title}
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                    <span className="font-mono-tech absolute left-5 top-5 rounded border border-[#14f14c]/40 bg-black/80 px-3 py-1 text-[11px] font-semibold tracking-widest text-[#14f14c] uppercase">
                      Featured Essay
                    </span>
                  </button>

                  <div className="flex flex-col justify-between p-7 sm:p-10">
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center gap-3 text-xs text-[#9aa39e]">
                        <span className="font-mono-tech font-bold text-[#14f14c] uppercase">
                          {featured.category}
                        </span>
                        <span>·</span>
                        <span>{featured.date}</span>
                        <span>·</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5 text-[#14f14c]" />
                          {featured.readTime}
                        </span>
                      </div>

                      <h2 className="font-display text-2xl font-bold leading-snug text-[#f4f6f5] sm:text-3xl">
                        {featured.title}
                      </h2>

                      <p className="text-sm leading-relaxed text-[#a3aca7] sm:text-base">
                        {featured.excerpt}
                      </p>
                    </div>

                    <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                      <div>
                        <div className="text-sm font-semibold text-[#f4f6f5]">
                          {featured.author}
                        </div>
                        <div className="text-xs text-[#7c8781]">{featured.authorRole}</div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveArticle(featured)}
                        className="inline-flex items-center gap-2 rounded-md bg-[#14f14c] px-4 py-2.5 text-xs font-bold tracking-wider text-[#050606] uppercase transition hover:bg-[#32ff65] cursor-pointer"
                      >
                        Read Article
                        <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            )}

            {/* Remaining Articles Grid */}
            {rest.length > 0 && (
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {rest.map((article) => (
                  <article
                    key={article.id}
                    className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0b0e0c] transition-all duration-300 hover:border-[#14f14c]/45"
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => setActiveArticle(article)}
                        className="relative block aspect-[16/10] w-full overflow-hidden text-left cursor-pointer"
                      >
                        <img
                          src={article.coverImage}
                          alt={article.title}
                          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0e0c] via-transparent to-transparent" />
                      </button>

                      <div className="space-y-3 p-6 pb-4">
                        <div className="flex items-center justify-between text-[11px] text-[#8f9993]">
                          <span className="font-mono-tech font-bold text-[#14f14c] uppercase">
                            {article.category}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3 w-3 text-[#14f14c]" />
                            {article.readTime}
                          </span>
                        </div>

                        <h3 className="font-display text-xl font-bold leading-snug text-[#f4f6f5] transition-colors group-hover:text-[#14f14c]">
                          <button
                            type="button"
                            onClick={() => setActiveArticle(article)}
                            className="text-left cursor-pointer"
                          >
                            {article.title}
                          </button>
                        </h3>

                        <p className="line-clamp-3 text-sm leading-relaxed text-[#9aa39e]">
                          {article.excerpt}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-white/10 px-6 py-4">
                      <span className="text-xs font-medium text-[#cfd6d2]">
                        {article.author}
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveArticle(article)}
                        className="inline-flex items-center gap-1 text-xs font-bold tracking-wider text-[#14f14c] uppercase cursor-pointer"
                      >
                        Read
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </section>

      <CtaBanner />

      <ArticleModal
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
      />
    </div>
  );
}
