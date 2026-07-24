import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG_POSTS } from "@/constants/content";
import Container from "@/components/ui/Container";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Badge from "@/components/ui/Badge";
import Avatar from "@/components/ui/Avatar";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { generateMetadata as seoMetadata } from "@/lib/seo";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return {};
  return seoMetadata({
    title: `${post.title} — Catalyst B2B Blog`,
    description: post.excerpt,
    path: `/blog/${slug}`,
    author: post.author.name,
    publishedAt: post.publishedAt,
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const currentIndex = BLOG_POSTS.findIndex((p) => p.slug === slug);
  const prevPost = currentIndex > 0 ? BLOG_POSTS[currentIndex - 1] : null;
  const nextPost = currentIndex < BLOG_POSTS.length - 1 ? BLOG_POSTS[currentIndex + 1] : null;

  const publishedDate = new Date(post.publishedAt).toLocaleDateString("en-US", {
    weekday: "long", month: "long", day: "numeric", year: "numeric",
  });

  return (
    <>
      <Container className="pt-24 md:pt-28">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Blog", href: "/blog" },
            { label: post.title },
          ]}
        />
      </Container>

      <article className="py-16 md:py-20">
        <Container>
          <div className="mx-auto max-w-3xl">
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-center gap-3">
                <Badge variant="outline">{post.category}</Badge>
                <span className="text-sm text-editorial-stone/60">{post.readingTime} min read</span>
              </div>
              <h1 className="mt-4 font-serif text-4xl font-medium leading-[1.15] tracking-tight text-editorial-charcoal sm:text-5xl">
                {post.title}
              </h1>
              <div className="mt-6 flex items-center gap-4">
                <Avatar initials={post.author.initials} size="md" />
                <div>
                  <p className="text-sm font-medium text-editorial-charcoal">{post.author.name}</p>
                  <p className="text-sm text-editorial-stone/70">{post.author.role} &middot; {publishedDate}</p>
                </div>
              </div>
            </div>

            {/* Content */}
            <div>
              <p className="text-lg leading-relaxed text-editorial-stone">
                {post.excerpt}
              </p>
              <div className="mt-8 space-y-4 text-base leading-relaxed text-editorial-stone">
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                </p>
                <p>
                  Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                </p>
                <h2 className="font-serif text-2xl font-medium text-editorial-charcoal">Key Takeaways</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Enterprise learning is being transformed by AI and personalization technologies</li>
                  <li>Organizations that invest in modern learning platforms see measurable improvements in employee performance</li>
                  <li>Data-driven approaches to learning enable better decision-making and resource allocation</li>
                </ul>
                <p>
                  Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
                </p>
              </div>
            </div>

            {/* Tags */}
            <div className="mt-10 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-editorial-ivory px-4 py-1.5 text-xs font-medium text-editorial-stone"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Navigation */}
            <div className="mt-12 grid gap-4 border-t border-editorial-clay/30 pt-8 sm:grid-cols-2">
              {prevPost ? (
                <Link
                  href={`/blog/${prevPost.slug}`}
                  className="group flex items-center gap-3 rounded-xl border border-editorial-clay/40 p-5 transition-all hover:shadow-[0_4px_16px_rgba(45,42,36,0.06)]"
                >
                  <FiArrowLeft className="h-4 w-4 text-editorial-stone/60 group-hover:text-editorial-charcoal" />
                  <div>
                    <p className="text-xs text-editorial-stone/60">Previous</p>
                    <p className="text-sm font-medium text-editorial-charcoal line-clamp-1">{prevPost.title}</p>
                  </div>
                </Link>
              ) : <div />}
              {nextPost && (
                <Link
                  href={`/blog/${nextPost.slug}`}
                  className="group flex items-center gap-3 rounded-xl border border-editorial-clay/40 p-5 transition-all hover:shadow-[0_4px_16px_rgba(45,42,36,0.06)] sm:text-right"
                >
                  <div className="flex-1">
                    <p className="text-xs text-editorial-stone/60">Next</p>
                    <p className="text-sm font-medium text-editorial-charcoal line-clamp-1">{nextPost.title}</p>
                  </div>
                  <FiArrowRight className="h-4 w-4 text-editorial-stone/60 group-hover:text-editorial-charcoal" />
                </Link>
              )}
            </div>
          </div>
        </Container>
      </article>
    </>
  );
}
