import { ExternalLink } from "lucide-react";
import { REPO_URL } from "@/constants/links";

/** Подвал экрана входа: с чего начать демо и ссылка на README репозитория */
const DemoFooter = () => {
  return (
    <footer className="flex flex-col gap-2 text-sm text-[var(--color-text-muted)]">
      <p>
        С чего начать: войдите сотрудником и откройте «Документы» — в договоре юрист в отпуске, этап
        можно передать заместителю.
      </p>
      <a
        href={REPO_URL}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-1 self-start text-[var(--color-primary)] hover:underline"
      >
        Как устроено — README
        <ExternalLink className="size-3.5" aria-hidden />
      </a>
    </footer>
  );
};

export default DemoFooter;
