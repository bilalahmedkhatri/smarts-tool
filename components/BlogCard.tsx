import Link from 'next/link';
import { BookOpen } from 'lucide-react';
import BlogCardLoading from './BlogCardLoading';

export type BlogCardProps = {
  href: string;
  title: string;
  category: string;
  /** ISO 8601 publication date. */
  publishDate: string;
  dateLabel?: string;
  /** Pass an image URL approved by the caller's media policy. */
  image?: { src: string; alt: string };
};

export default function BlogCard({ href, title, category, publishDate, image, dateLabel }: BlogCardProps) {
  return (
    <article className="h-full min-w-0">
      <Link
        href={href}
        className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-900"
      >
        <BlogCardLoading />
        <div className="relative aspect-[16/9] overflow-hidden border-b border-slate-100 bg-slate-100">
          {image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={image.src}
              alt={image.alt}
              width={640}
              height={360}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.03]"
            />
          ) : (
            <div aria-hidden="true" className="flex h-full items-center justify-center bg-gradient-to-br from-slate-50 to-slate-200">
              <div className="rounded-2xl border border-white bg-white/70 p-5 shadow-sm">
                <BookOpen className="h-10 w-10 text-slate-400" strokeWidth={1.25} />
              </div>
            </div>
          )}
        </div>
        <div className="flex flex-1 flex-col items-start p-4">
          <span className="mb-4 max-w-full break-words rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
            {category}
          </span>
          <h2 className="mb-6 break-words text-xl font-bold leading-snug tracking-tight text-slate-900 group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
            {title}
          </h2>
          <time dateTime={publishDate} className="mt-auto text-sm text-slate-500">
            {dateLabel && `${dateLabel} `}
            {new Date(publishDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}
          </time>
        </div>
      </Link>
    </article>
  );
}
