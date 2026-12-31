import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export default function Breadcrumbs({ items = [] }) {
  return (
    <nav aria-label="Breadcrumb" className="border-b border-[#C9D8C7] bg-[#FFFFFF]">
      <div className="portal-container py-3">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-[#6F9272]">
          <li className="inline-flex items-center">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 hover:text-[#204B37] transition-colors font-medium"
            >
              <Home className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
              <span>Home</span>
            </Link>
          </li>
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <li key={item.label} className="inline-flex items-center gap-1.5">
                <ChevronRight className="w-3.5 h-3.5 text-[#5A6B5E]" strokeWidth={1.5} aria-hidden="true" />
                {isLast || !item.to ? (
                  <span className="text-[#204B37] font-medium" aria-current={isLast ? 'page' : undefined}>
                    {item.label}
                  </span>
                ) : (
                  <Link to={item.to} className="hover:text-[#204B37] transition-colors">
                    {item.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
