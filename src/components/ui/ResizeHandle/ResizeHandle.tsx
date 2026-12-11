import { useRef, type KeyboardEvent, type PointerEvent } from "react";
import { cn } from "@/utils/cn";

interface ResizeHandleProps {
  value: number;
  min: number;
  max: number;
  step?: number;
  label: string;
  onChange: (value: number) => void;
  onReset?: () => void;
  className?: string;
}

const ResizeHandle = ({
  value,
  min,
  max,
  step = 16,
  label,
  onChange,
  onReset,
  className,
}: ResizeHandleProps) => {
  const drag = useRef<{ startX: number; startValue: number } | null>(null);

  const stop = (event: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    drag.current = null;
    delete document.documentElement.dataset.resizing;
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture?.(event.pointerId);
    drag.current = { startX: event.clientX, startValue: value };
    document.documentElement.dataset.resizing = "";
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    onChange(drag.current.startValue + event.clientX - drag.current.startX);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const next = {
      ArrowLeft: value - step,
      ArrowRight: value + step,
      Home: min,
      End: max,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    onChange(next);
  };

  return (
    <div
      role="separator"
      aria-orientation="vertical"
      aria-label={label}
      aria-valuenow={value}
      aria-valuemin={min}
      aria-valuemax={max}
      tabIndex={0}
      title={onReset ? `${label}: потяните, двойной клик — по умолчанию` : label}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={stop}
      onPointerCancel={stop}
      onDoubleClick={onReset}
      onKeyDown={onKeyDown}
      className={cn(
        "group flex w-3 cursor-col-resize touch-none justify-center outline-none",
        className,
      )}
    >
      <span
        className="h-full w-0.5 rounded-full transition-colors group-hover:bg-[var(--color-border-strong)] group-focus-visible:bg-[var(--color-focus)] group-active:bg-[var(--color-primary)]"
        aria-hidden
      />
    </div>
  );
};

export default ResizeHandle;
