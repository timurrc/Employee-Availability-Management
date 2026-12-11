import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/utils/cn";

interface PageHeaderProps extends Omit<ComponentProps<"header">, "title"> {
  /** Заголовок страницы — единственный h1 на экране */
  title: ReactNode;
  /** Строка под заголовком: контекст дня, должность, автор документа */
  description?: ReactNode;
  /** Над заголовком — бренд на экране входа */
  eyebrow?: ReactNode;
  /** Слева от заголовка — аватар сотрудника */
  leading?: ReactNode;
  /** Сразу за заголовком — статус документа, переключатель года */
  meta?: ReactNode;
  /** Справа — главное действие страницы */
  actions?: ReactNode;
  /** center — шапка гостевого экрана (вход) */
  align?: "start" | "center";
}

/**
 * Шапка страницы: заголовок 20/600, подзаголовок, действия справа.
 * Шапка приложения (поиск, тема) — Topbar в MainLayout; эта — у каждой страницы своя,
 * поэтому вставляется в страницу. children — строки под шапкой: «Сейчас у…», алерты.
 */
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
