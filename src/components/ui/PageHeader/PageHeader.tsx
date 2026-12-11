import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/utils/cn";

interface PageHeaderProps extends Omit<ComponentProps<"header">, "title"> {
  title: ReactNode;
  description?: ReactNode;
  eyebrow?: ReactNode;
  leading?: ReactNode;
  meta?: ReactNode;
  actions?: ReactNode;
  align?: "start" | "center";
}

const PageHeader = ({
  title,
  description,
  eyebrow,
  leading,
  meta,
  actions,
  align = "start",
  className,
  children,
  ...props
}: PageHeaderProps) => {
  const centered = align === "center";

  return (
    <header
      className={cn("flex flex-col gap-2", centered && "items-center text-center", className)}
      {...props}
    >
      <div className={cn("flex flex-wrap items-start gap-4", centered && "justify-center")}>
        {leading}
        <div
          className={cn(
            "flex min-w-0 flex-1 basis-40 flex-col gap-1",
            centered && "items-center gap-2",
          )}
        >
          {eyebrow}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <h1 className="text-xl font-semibold tracking-[-0.01em]">{title}</h1>
            {meta}
          </div>
          {description && <p className="text-[var(--color-text-muted)]">{description}</p>}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
      </div>
      {children}
    </header>
  );
};

export default PageHeader;
