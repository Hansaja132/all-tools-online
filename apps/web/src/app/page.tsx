'use client';

import * as React from 'react';
import { Search, Code2, Image, FileText, Palette, Star, ArrowRight, Heart, Coins, GraduationCap, Monitor } from 'lucide-react';
import { siteConfig } from '@tools-website/config';
import { Card, Button, SearchInput } from '@tools-website/ui';
import { useSearchStore } from '../lib/store/search-store';
import { useFavoritesStore } from '../lib/store/favorites-store';
import { AdsterraResponsiveBanner, AdsterraNative } from '../components/ads';

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://www.multi-tools.app/#website",
      "name": "Multi Tools",
      "url": "https://www.multi-tools.app/",
      "description": "Multi Tools provides free online utilities for productivity, PDF tasks, generators, and text conversion."
    },
    {
      "@type": "WebApplication",
      "@id": "https://www.multi-tools.app/#webapp",
      "name": "Multi Tools",
      "url": "https://www.multi-tools.app/",
      "applicationCategory": "UtilitiesApplication",
      "operatingSystem": "Any",
      "description": "A collection of online tools including PDF utilities, UUID generators, QR code generators, color pickers, and text converters.",
      "isPartOf": {
        "@id": "https://www.multi-tools.app/#website"
      }
    }
  ]
};

export default function HomePage() {
  const { query, setQuery, categoryFilter, setCategoryFilter } = useSearchStore();
  const { favorites, toggleFavorite, isFavorite } = useFavoritesStore();
  const [activeFaq, setActiveFaq] = React.useState<number | null>(null);

  // Map category slugs to icons
  const getCategoryIcon = (slug: string) => {
    switch (slug) {
      case 'developer-tools':
        return <Code2 className="h-6 w-6 text-violet-500" />;
      case 'image-tools':
        return <Image className="h-6 w-6 text-emerald-500" />;
      case 'text-tools':
        return <FileText className="h-6 w-6 text-blue-500" />;
      case 'color-tools':
        return <Palette className="h-6 w-6 text-pink-500" />;
      case 'crypto-tools':
        return <Coins className="h-6 w-6 text-amber-500 animate-pulse" />;
      case 'study-tools':
        return <GraduationCap className="h-6 w-6 text-teal-400" />;
      case 'pdf-tools':
        return <FileText className="h-6 w-6 text-rose-500" />;
      case 'device-testing-tools':
        return <Monitor className="h-6 w-6 text-cyan-500" />;
      default:
        return <Code2 className="h-6 w-6 text-zinc-500" />;
    }
  };

  // Filter tools based on query and category filter
  const filteredTools = (siteConfig as any).tools.filter((tool: any) => {
    const matchesSearch =
      tool.name.toLowerCase().includes(query.toLowerCase()) ||
      tool.description.toLowerCase().includes(query.toLowerCase()) ||
      tool.keywords.some((kw: string) => kw.toLowerCase().includes(query.toLowerCase()));

    const matchesCategory = !categoryFilter || tool.category === categoryFilter;

    return matchesSearch && matchesCategory;
  });

  const faqs = [
    {
      q: 'Are these tools free to use?',
      a: 'Yes! All of our core tools (such as JSON Formatter, UUID Generator, and Color Picker) are 100% free and run directly in your web browser. No registration is required.',
    },
    {
      q: 'Is my data secure?',
      a: 'Absolutely. All client-side tools process your data directly in your browser. Your input data is never sent to our servers, ensuring total privacy and security.',
    },
    {
      q: 'Will you add more tools in the future?',
      a: 'Yes, we are continuously building and releasing new tools. You can subscribe to our newsletter to receive updates when new utilities go live.',
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <div className="relative isolate overflow-hidden">
      {/* Dynamic Background Glows */}
      <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80">
        <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-violet-300 to-indigo-600 opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-6xl">
            Free online tools for documents, text, code, and{' '}
            <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent dark:from-violet-400 dark:to-indigo-400">
              more
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
            Use practical PDF, developer, image, text, color, crypto, and study tools. Tools that handle sensitive files explain when processing stays in your browser.
          </p>

          {/* Search Bar Container */}
          <div className="mx-auto mt-10 max-w-xl">
            <SearchInput
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onClear={() => setQuery('')}
              placeholder="Search by tool name, description, or keywords..."
            />
          </div>
        </div>

        {/* Categories Section */}
        <div className="mt-16">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button
              variant={categoryFilter === null ? 'primary' : 'outline'}
              onClick={() => setCategoryFilter(null)}
              size="sm"
            >
              All Tools
            </Button>
            {siteConfig.categories.map((cat) => (
              <Button
                key={cat.slug}
                variant={categoryFilter === cat.slug ? 'primary' : 'outline'}
                onClick={() => setCategoryFilter(cat.slug)}
                size="sm"
                className="flex items-center space-x-1.5"
              >
                <span>{cat.name}</span>
              </Button>
            ))}
          </div>
        </div>

        {/* Grid Tools Listing */}
        <div className="mt-12">
          {filteredTools.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredTools.map((tool: any) => {
                const fav = isFavorite(tool.slug);
                return (
                  <Card key={tool.slug} hoverable className="flex flex-col justify-between relative group">
                    <div>
                      {/* Top Action Row */}
                      <div className="flex items-center justify-between">
                        <div className="rounded-lg bg-zinc-100 p-2.5 dark:bg-zinc-800">
                          {getCategoryIcon(tool.category)}
                        </div>
                        <button
                          aria-label={`${fav ? 'Remove' : 'Add'} ${tool.name} ${fav ? 'from' : 'to'} favorites`}
                          onClick={() => toggleFavorite(tool.slug)}
                          className="rounded-full p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-red-500 dark:hover:bg-zinc-800 transition-colors"
                        >
                          <Heart className={`h-5 w-5 ${fav ? 'fill-red-500 text-red-500' : ''}`} />
                        </button>
                      </div>

                      {/* Tool Info */}
                      <h3 className="mt-4 text-lg font-bold text-zinc-900 dark:text-zinc-100">
                        {tool.name}
                      </h3>
                      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 line-clamp-3">
                        {tool.description}
                      </p>
                    </div>

                    {/* Footer Button Link */}
                    <div className="mt-6">
                      <a href={`/${tool.category}/${tool.slug}`} className="w-full inline-block">
                        <Button variant="outline" className="w-full justify-between group-hover:bg-violet-50 dark:group-hover:bg-zinc-800 transition-colors text-sm">
                          <span>Use Tool</span>
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </a>
                    </div>
                  </Card>
                );
              })}
            </div>
          ) : (
            <div className="py-12 text-center">
              <p className="text-lg text-zinc-500 dark:text-zinc-400">No tools found matching your query.</p>
              <Button variant="ghost" onClick={() => setQuery('')} className="mt-2 text-violet-600 dark:text-violet-400">
                Clear search filter
              </Button>
            </div>
          )}
        </div>

        {/* Post-Grid Responsive Ad */}
        <AdsterraResponsiveBanner placement="homeAfterGrid" className="mt-16 mb-0" />

        {/* FAQs Accordion */}
        <div className="mx-auto mt-32 max-w-3xl border-t border-zinc-200 pt-16 dark:border-zinc-800">
          <h2 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white text-center">
            Frequently Asked Questions
          </h2>
          <dl className="mt-10 space-y-6 divide-y divide-zinc-200 dark:divide-zinc-800">
            {faqs.map((faq, index) => (
              <div key={index} className="pt-6">
                <dt className="text-lg">
                  <button
                    onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                    className="flex w-full items-start justify-between text-left text-zinc-900 dark:text-white"
                  >
                    <span className="font-bold">{faq.q}</span>
                    <span className="ml-6 flex h-7 items-center text-zinc-400">
                      {activeFaq === index ? '-' : '+'}
                    </span>
                  </button>
                </dt>
                {activeFaq === index && (
                  <dd className="mt-2 pr-12 transition-all">
                    <p className="text-base text-zinc-600 dark:text-zinc-400">{faq.a}</p>
                  </dd>
                )}
              </div>
            ))}
          </dl>
        </div>

        {/* Site standards and ownership */}
        <section className="mt-32" aria-labelledby="why-heading">
          <div className="text-center">
            <h2 id="why-heading" className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
              Useful tools, explained honestly
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-zinc-600 dark:text-zinc-400">
              A working utility is only useful when you understand what it does, where your data goes, and what its limits are.
            </p>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              ['Working outcomes', 'Each published tool is built around a specific result you can copy, download, or use immediately.'],
              ['Plain-language guidance', 'Tool pages include steps, practical context, and limitations instead of keyword-only descriptions.'],
              ['Visible accountability', 'Our review approach, privacy practices, and correction contact are available to every visitor.'],
            ].map(([title, description]) => (
              <div key={title} className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
                <h3 className="font-bold text-zinc-900 dark:text-white">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{description}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-zinc-600 dark:text-zinc-400">
            Read <a href="/about" className="font-semibold text-violet-600 hover:underline dark:text-violet-400">how MultiTools is maintained</a> or <a href="/contact" className="font-semibold text-violet-600 hover:underline dark:text-violet-400">report a problem</a>.
          </p>
        </section>

        {/* Pre-CTA Native Ad */}
        <AdsterraNative placement="homeBeforeCta" className="mt-16 mb-0" />

        <div className="relative mt-24 overflow-hidden rounded-3xl bg-zinc-900 px-6 py-16 shadow-xl dark:bg-zinc-950 sm:px-12 sm:py-20">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(45rem_50rem_at_top,theme(colors.violet.800),theme(colors.zinc.900))] opacity-40" />
          <div className="mx-auto max-w-xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Find a tool that needs improvement?
            </h2>
            <p className="mx-auto mt-4 max-w-md text-zinc-300">
              Tell us what failed, which browser you used, and what result you expected. Specific feedback helps us improve the utility for everyone.
            </p>
            <a href="/contact" className="mt-7 inline-flex rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-zinc-900 hover:bg-zinc-100">
              Contact the MultiTools team
            </a>
          </div>
        </div>
      </div>
    </div>
  </>
  );
}
