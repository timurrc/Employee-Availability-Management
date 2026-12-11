import { CalendarCheck } from "lucide-react";
import { Link, NavLink, useLocation } from "react-router-dom";
import AccountSwitcher from "@/components/modules/AccountSwitcher/AccountSwitcher";
import EmployeeSearch from "@/components/modules/EmployeeSearch/EmployeeSearch";
import { canSee, findNavItem, NAV_GROUPS, NAV_ITEMS } from "@/constants/navigation";
import { ROUTES } from "@/constants/routes";
import { useAuthStore } from "@/store/auth.store";
import { cn } from "@/utils/cn";

interface SidebarProps {
  onNavigate?: () => void;
}

const Sidebar = ({ onNavigate }: SidebarProps) => {
  const role = useAuthStore((state) => state.user?.role);
  const { pathname } = useLocation();
  const activeItem = findNavItem(pathname);

  return (
    <div className="flex h-full flex-col gap-3 bg-[var(--color-surface)] py-3">
      <Link
        to={ROUTES.HOME}
        onClick={onNavigate}
        className="mx-3 flex h-10 shrink-0 items-center gap-2 rounded-[var(--radius-md)] px-2 text-md font-semibold"
      >
        <CalendarCheck className="size-5 shrink-0 text-[var(--color-primary)]" aria-hidden />
        <span className="truncate">Доступность</span>
      </Link>

      <div className="px-3">
        <EmployeeSearch onDone={onNavigate} className="max-w-none" />
      </div>

      <nav aria-label="Разделы" className="flex flex-1 flex-col gap-3 overflow-y-auto px-3">
        {NAV_GROUPS.map((group) => {
          const items = NAV_ITEMS.filter((item) => item.group === group.id && canSee(item, role));
          if (items.length === 0) return null;
          return (
            <div key={group.id} className="flex flex-col gap-0.5">
              <p className="px-2 pt-1 pb-1 text-sm text-[var(--color-text-subtle)]">
                {group.label}
              </p>
              {items.map(({ label, to, icon: Icon }) => {
                const isActive = activeItem?.to === to;
                return (
                  <NavLink
                    key={to}
                    to={to}
                    onClick={onNavigate}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "flex h-9 items-center gap-3 rounded-[var(--radius-md)] px-2 text-base text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-surface-2)] hover:text-[var(--color-text)]",
                      isActive &&
                        "bg-[var(--color-bg)] font-medium text-[var(--color-text)] hover:bg-[var(--color-bg)]",
                    )}
                  >
                    <Icon
                      className={cn("size-5 shrink-0", isActive && "text-[var(--color-primary)]")}
                      strokeWidth={1.75}
                      aria-hidden
                    />
                    <span className="truncate">{label}</span>
                  </NavLink>
                );
              })}
            </div>
          );
        })}
      </nav>

      <div className="px-3">
        <AccountSwitcher />
      </div>
    </div>
  );
};

export default Sidebar;
