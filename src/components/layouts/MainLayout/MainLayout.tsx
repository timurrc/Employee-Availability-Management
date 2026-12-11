import { Suspense, useEffect, useRef, useState, type CSSProperties } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { Outlet, useLocation } from "react-router-dom";
import Container from "@/components/layouts/Container/Container";
import Sidebar from "@/components/modules/Sidebar/Sidebar";
import Topbar from "@/components/modules/Topbar/Topbar";
import ErrorFallback from "@/components/ui/ErrorFallback/ErrorFallback";
import PageLoader from "@/components/ui/PageLoader/PageLoader";
import ResizeHandle from "@/components/ui/ResizeHandle/ResizeHandle";
import { SIDEBAR_WIDTH } from "@/constants/sidebar";
import { selectIsAuth, useAuthStore } from "@/store/auth.store";
import { useUiStore } from "@/store/ui.store";

const Page = ({ pathname }: { pathname: string }) => (
  <ErrorBoundary FallbackComponent={ErrorFallback} resetKeys={[pathname]}>
    <Suspense fallback={<PageLoader />}>
      <Outlet />
    </Suspense>
  </ErrorBoundary>
);

const MainLayout = () => {
  const { pathname } = useLocation();
  const isAuth = useAuthStore(selectIsAuth);
  const sidebarWidth = useUiStore((state) => state.sidebarWidth);
  const setSidebarWidth = useUiStore((state) => state.setSidebarWidth);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setDrawerOpen(false);
  }

  useEffect(() => {
    panelRef.current?.scrollTo?.({ top: 0 });
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setDrawerOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawerOpen]);

  if (!isAuth) {
    return (
      <main className="min-h-svh bg-[var(--color-bg)] py-12 md:py-20">
        <Container>
          <Page pathname={pathname} />
        </Container>
      </main>
    );
  }

  return (
    <div
      className="flex min-h-svh bg-[var(--color-surface)] lg:h-svh lg:overflow-hidden"
      style={{ "--sidebar-w": `${sidebarWidth}px` } as CSSProperties}
    >
      <aside className="hidden w-[var(--sidebar-w)] max-w-[40vw] shrink-0 lg:block">
        <Sidebar />
      </aside>
      <ResizeHandle
        label="Ширина меню"
        value={sidebarWidth}
        min={SIDEBAR_WIDTH.min}
        max={SIDEBAR_WIDTH.max}
        step={SIDEBAR_WIDTH.step}
        onChange={setSidebarWidth}
        onReset={() => setSidebarWidth(SIDEBAR_WIDTH.initial)}
        className="hidden shrink-0 py-5 lg:flex"
      />

      {drawerOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Меню"
        >
          <div
            className="absolute inset-0 bg-[var(--color-overlay)]"
            onClick={() => setDrawerOpen(false)}
            aria-hidden
          />
          <div className="absolute inset-y-0 left-0 w-[85%] max-w-80 shadow-[var(--shadow-modal)]">
            <Sidebar onNavigate={() => setDrawerOpen(false)} />
          </div>
        </div>
      )}

      <div
        ref={panelRef}
        className="flex min-w-0 flex-1 flex-col bg-[var(--color-bg)] lg:my-3 lg:mr-3 lg:overflow-y-auto lg:rounded-[var(--radius-xl)]"
      >
        <Topbar onOpenMenu={() => setDrawerOpen(true)} />
        <main className="flex-1 py-5 md:py-8">
          <Container>
            <Page pathname={pathname} />
          </Container>
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
