import { Link } from 'react-router-dom';
import type { BreadcrumbEntry } from '../../seo/seoConfig';

interface BreadcrumbsProps {
  items: BreadcrumbEntry[];
  tone?: 'light' | 'dark';
  className?: string;
}

export function Breadcrumbs({ items, tone = 'dark', className = '' }: BreadcrumbsProps) {
  if (items.length <= 1) return null;

  const linkClass =
    tone === 'light'
      ? 'text-white/75 transition-colors hover:text-white'
      : 'text-[#555555] transition-colors hover:text-[#14337A]';

  const currentClass =
    tone === 'light' ? 'font-semibold text-white' : 'font-semibold text-black';

  const separatorClass = tone === 'light' ? 'text-white/40' : 'text-[#555555]/50';

  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-2 text-xs tracking-wide">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.path} className="inline-flex items-center gap-2">
              {idx > 0 && (
                <span aria-hidden="true" className={separatorClass}>
                  /
                </span>
              )}
              {isLast ? (
                <span aria-current="page" className={currentClass}>
                  {item.name}
                </span>
              ) : (
                <Link to={item.path} className={linkClass}>
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
