import { ChevronRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/utils/cn";

export interface BreadcrumbItem {
  label: ReactNode;
  to?: string;
}

interface BreadcrumbsProps extends ComponentProps<"nav"> {
  items: BreadcrumbItem[];
}

const Breadcrumbs = ({ items, className, ...props }: BreadcrumbsProps) => {
  return (
    <nav aria-label="Навигационная цепочка" className={cn("min-w-0", className)} {...props}>
      <ol className="flex min-w-0 flex-wrap items-center gap-1 text-sm text-[var(--color-text-muted)]">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={index} className="flex min-w-0 items-center gap-1">
              {item.to && !isLast ? (
                <Link
                  to={item.to}
                  className="rounded-[var(--radius-sm)] px-1 py-0.5 transition-colors hover:bg-[var(--color-surface-2)] hover:text-[var(--color-text)]"
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={cn("truncate px-1 py-0.5", isLast && "text-[var(--color-text)]")}
                >
                  {item.label}
                </span>
              )}
              {!isLast && (
                <ChevronRight
                  className="size-3.5 shrink-0 text-[var(--color-text-subtle)]"
                  aria-hidden
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;
