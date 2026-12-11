import { useId, type ComponentProps } from "react";
import { cn } from "@/utils/cn";

interface TextareaProps extends ComponentProps<"textarea"> {
  label?: string;
  error?: string;
  hint?: string;
}

const Textarea = ({ label, error, hint, id, className, rows = 3, ...props }: TextareaProps) => {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const noteId = `${fieldId}-note`;

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={fieldId} className="text-sm font-medium text-[var(--color-text-muted)]">
          {label}
        </label>
      )}
      <textarea
        id={fieldId}
        rows={rows}
        aria-invalid={Boolean(error)}
        aria-describedby={error || hint ? noteId : undefined}
        className={cn(
          "resize-y rounded-[var(--radius-md)] bg-[var(--color-field)] px-3 py-2 transition-colors outline-none placeholder:text-[var(--color-text-subtle)] hover:bg-[var(--color-surface-3)] focus:bg-[var(--color-bg)] focus:ring-2 focus:ring-[var(--color-focus)]",
          error && "ring-2 ring-[var(--color-danger)]",
          className,
        )}
        {...props}
      />
      {(error || hint) && (
        <span
          id={noteId}
          className={cn(
            "text-sm",
            error ? "text-[var(--color-danger)]" : "text-[var(--color-text-muted)]",
          )}
        >
          {error ?? hint}
        </span>
      )}
    </div>
  );
};

export default Textarea;
