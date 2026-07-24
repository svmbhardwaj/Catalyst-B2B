"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import SearchInput from "@/components/ui/SearchInput";
import Avatar from "@/components/ui/Avatar";
import Badge from "@/components/ui/Badge";
import Pagination from "@/components/ui/Pagination";
import { BLOG_POSTS } from "@/constants/content";
import { useDebounce } from "@/hooks/useDebounce";

const ITEMS_PER_PAGE = 6;

const categories = ["All", ...new Set(BLOG_POSTS.map((p) => p.category))];

export default function BlogPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const debouncedSearch = useDebounce(search, 300);

  const filtered = useMemo(() => {
    return BLOG_POSTS.filter((post) => {
      const matchesCategory = activeCategory === "All" || post.category === activeCategory;
      const matchesSearch = !debouncedSearch ||
        post.title.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        post.tags.some((t) => t.toLowerCase().includes(debouncedSearch.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, debouncedSearch]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginatedPosts = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <>
      <Container className="pt-24 md:pt-28">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blog" }]} />
      </Container>

      <section className="py-16 md:py-20">
        <Container>
          <SectionTitle
            badge="Blog"
            title="Thought Leadership & Insights"
            subtitle="Stay up to date with the latest trends, best practices, and innovations in enterprise learning and development."
          />

          {/* Search & Filters */}
          <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => { setActiveCategory(cat); setCurrentPage(1); }}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium tracking-wider uppercase transition-colors ${
                    activeCategory === cat
                      ? "bg-editorial-charcoal text-editorial-warm"
                      : "bg-editorial-ivory text-editorial-stone hover:text-editorial-charcoal"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <SearchInput
              value={search}
              onChange={(v) => { setSearch(v); setCurrentPage(1); }}
              placeholder="Search articles..."
              className="w-full sm:w-64"
            />
          </div>

          {/* Articles Grid */}
          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {paginatedPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group rounded-2xl border border-editorial-clay/40 bg-editorial-warm p-6 transition-all duration-300 hover:shadow-[0_8px_32px_rgba(45,42,36,0.06)] hover:-translate-y-0.5"
              >
                <div className="mb-4 flex items-center gap-2">
                  <Badge variant="outline">{post.category}</Badge>
                  <span className="text-xs text-editorial-stone/60">{post.readingTime} min read</span>
                </div>
                <h3 className="font-serif text-xl font-medium text-editorial-charcoal transition-colors group-hover:text-editorial-muted-blue">
                  {post.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-editorial-stone line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <Avatar initials={post.author.initials} size="sm" />
                  <div>
                    <p className="text-xs font-medium text-editorial-charcoal">{post.author.name}</p>
                    <p className="text-xs text-editorial-stone/60">
                      {new Date(post.publishedAt).toLocaleDateString("en-US", {
                        month: "long", day: "numeric", year: "numeric",
                      })}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Empty State */}
          {paginatedPosts.length === 0 && (
            <div className="py-20 text-center">
              <p className="text-editorial-stone">No articles found matching your search.</p>
              <button
                type="button"
                onClick={() => { setSearch(""); setActiveCategory("All"); }}
                className="mt-4 text-sm font-medium text-editorial-muted-blue underline hover:text-editorial-charcoal"
              >
                Clear filters
              </button>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-12">
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
