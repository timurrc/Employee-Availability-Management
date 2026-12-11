import { ArrowRight, CalendarCheck, LoaderCircle } from "lucide-react";
import DemoFooter from "@/components/modules/DemoFooter/DemoFooter";
import Avatar from "@/components/ui/Avatar/Avatar";
import Badge from "@/components/ui/Badge/Badge";
import PageHeader from "@/components/ui/PageHeader/PageHeader";
import Skeleton from "@/components/ui/Skeleton/Skeleton";
import { useLoginPage } from "./useLoginPage";

const LoginPage = () => {
  const { accounts, isLoading, onSelect, pendingId } = useLoginPage();

  return (
    <section className="mx-auto flex max-w-[480px] flex-col gap-8">
      <PageHeader
        align="center"
        eyebrow={
          <p className="flex items-center gap-2 text-md font-semibold">
            <CalendarCheck className="size-6 text-[var(--color-primary)]" aria-hidden />
            Доступность
          </p>
        }
        title="Модуль доступности сотрудников для СЭД"
        description="Демо: данные вымышленные и хранятся в этом браузере."
      />

      <div className="flex flex-col gap-2">
        <h2 className="text-sm font-medium text-[var(--color-text-muted)]">Войти как</h2>
        <ul className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-elevated)]">
          {accounts.map(({ employeeId, label, hint, name, position }) => (
            <li key={employeeId} className="border-b border-[var(--color-border)] last:border-b-0">
              <button
                type="button"
                onClick={() => onSelect(employeeId)}
                disabled={Boolean(pendingId) || isLoading}
                aria-describedby={`login-hint-${employeeId}`}
                className="flex min-h-16 w-full cursor-pointer items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-[var(--color-surface-2)] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {name ? (
                  <Avatar name={name} size="lg" />
                ) : (
                  <Skeleton className="size-10 shrink-0 rounded-full" />
                )}
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  {/* Имя кнопки — из видимого текста (WCAG 2.5.3): «Руководитель: ФИО · должность» */}
                  <span className="sr-only">{label}: </span>
                  {name ? (
                    <span className="truncate font-medium">
                      {name}
                      <span className="font-normal text-[var(--color-text-muted)]">
                        {" "}
                        · {position}
                      </span>
                    </span>
                  ) : (
                    <Skeleton className="h-4 w-48" />
                  )}
                  <span
                    id={`login-hint-${employeeId}`}
                    className="text-sm text-[var(--color-text-muted)]"
                    aria-hidden
                  >
                    {hint}
                  </span>
                </span>
                <Badge tone="neutral" className="hidden sm:inline-flex" aria-hidden>
                  {label}
                </Badge>
                {pendingId === employeeId ? (
                  <LoaderCircle className="size-4 shrink-0 animate-spin" aria-hidden />
                ) : (
                  <ArrowRight
                    className="size-4 shrink-0 text-[var(--color-text-subtle)]"
                    aria-hidden
                  />
                )}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <DemoFooter />
    </section>
  );
};

export default LoginPage;
