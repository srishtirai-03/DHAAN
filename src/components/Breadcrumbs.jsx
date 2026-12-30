import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export default function Breadcrumbs({ items = [] }) {
  return (
    <nav aria-label="Breadcrumb" className="border-b border-[#C8D3A8] bg-white">
      <div className="portal-container py-3">
        <ol className="flex flex-wrap items-center gap-1.5 text-sm text-[#4D6648]">
          <li className="inline-flex items-center">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 hover:text-[#4F7F2B] transition-colors font-medium"
            >
              <Home className="w-4 h-4" aria-hidden="true" />
              <span>Home</span>
            </Link>
          </li>
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <li key={item.label} className="inline-flex items-center gap-1.5">
                <ChevronRight className="w-4 h-4 text-[#4D6648]" aria-hidden="true" />
                {isLast || !item.to ? (
                  <span className="text-[#24451F] font-semibold" aria-current={isLast ? 'page' : undefined}>
                    {item.label}
                  </span>
                ) : (
                  <Link to={item.to} className="hover:text-[#4F7F2B] transition-colors">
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
