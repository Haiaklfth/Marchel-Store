import { useId } from "react";

const controlBase =
  "ui-control min-h-11 rounded-control border border-midnight-border bg-card-surface px-control-x py-control-y text-sm text-text-primary placeholder:text-text-secondary/70 transition-colors focus-visible:border-accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary/25 disabled:cursor-not-allowed disabled:opacity-55";

const buttonVariants = {
  primary:
    "border border-accent-primary bg-accent-primary text-midnight-forest hover:bg-accent-primary/90",
  secondary:
    "border border-midnight-border bg-elevated-panel text-text-primary hover:border-text-secondary/60 hover:bg-card-surface",
  outline:
    "border border-midnight-border bg-transparent text-text-primary hover:border-accent-primary/70 hover:text-accent-primary",
  ghost:
    "border border-transparent bg-transparent text-text-secondary hover:bg-elevated-panel hover:text-text-primary",
  danger:
    "border border-red-400/40 bg-red-500/10 text-red-200 hover:bg-red-500/20",
};

const buttonSizes = {
  sm: "min-h-9 px-3 text-xs",
  md: "min-h-11 px-5 text-sm",
  lg: "min-h-12 px-6 text-base",
};

function joinClasses(...classes) {
  return classes.filter(Boolean).join(" ");
}

export function Button({
  children,
  className,
  variant = "primary",
  size = "md",
  isLoading = false,
  disabled = false,
  type = "button",
  ...props
}) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      className={joinClasses(
        "inline-flex min-w-0 items-center justify-center gap-2 rounded-full font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-midnight-forest disabled:pointer-events-none disabled:opacity-55",
        buttonVariants[variant] || buttonVariants.primary,
        buttonSizes[size] || buttonSizes.md,
        className,
      )}
    >
      {isLoading && (
        <span
          aria-hidden="true"
          className="size-4 animate-spin rounded-full border-2 border-current border-r-transparent motion-reduce:animate-none"
        />
      )}
      {children}
    </button>
  );
}

function FormField({
  as: Component = "input",
  label,
  hint,
  error,
  id,
  className,
  children,
  "aria-describedby": callerDescribedBy,
  "aria-invalid": callerAriaInvalid,
  ...props
}) {
  const generatedId = useId();
  const fieldId = id || generatedId;
  const hintId = hint ? `${fieldId}-hint` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;
  const describedBy = [
    ...(typeof callerDescribedBy === "string"
      ? callerDescribedBy.trim().split(/\s+/)
      : []),
    hintId,
    errorId,
  ]
    .filter(Boolean)
    .filter((value, index, values) => values.indexOf(value) === index)
    .join(" ") || undefined;
  const fieldProps = {
    ...props,
    id: fieldId,
    "aria-invalid": error ? true : callerAriaInvalid,
    "aria-describedby": describedBy,
    className: joinClasses(
      controlBase,
      error && "border-red-400/70 focus-visible:border-red-300 focus-visible:ring-red-400/25",
      Component === "textarea" && "min-h-28 resize-y",
      Component === "select" && "pr-9",
      className,
    ),
  };

  return (
    <div className="grid gap-2">
      {label && (
        <label
          htmlFor={fieldId}
          className="text-sm font-medium text-text-primary"
        >
          {label}
        </label>
      )}
      {Component === "input" && <input {...fieldProps} />}
      {Component === "textarea" && <textarea {...fieldProps} />}
      {Component === "select" && <select {...fieldProps}>{children}</select>}
      {hint && !error && (
        <p id={hintId} className="text-xs text-text-secondary">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="text-xs text-red-300" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export function Input(props) {
  return <FormField {...props} />;
}

export function Textarea(props) {
  return <FormField {...props} as="textarea" />;
}

export function Select(props) {
  return <FormField {...props} as="select" />;
}

const badgeVariants = {
  neutral: "border-midnight-border bg-elevated-panel text-text-secondary",
  accent: "border-accent-primary/25 bg-accent-primary/10 text-accent-primary",
  success: "border-emerald-400/25 bg-emerald-400/10 text-emerald-200",
  warning: "border-amber-300/25 bg-amber-300/10 text-amber-100",
  danger: "border-red-300/25 bg-red-400/10 text-red-200",
};

export function Badge({
  children,
  className,
  variant = "neutral",
  ...props
}) {
  return (
    <span
      {...props}
      className={joinClasses(
        "inline-flex min-h-6 items-center rounded-full border px-2.5 py-1 text-xs font-medium leading-none",
        badgeVariants[variant] || badgeVariants.neutral,
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Card({
  as: Component = "div",
  children,
  className,
  elevated = false,
  ...props
}) {
  return (
    <Component
      {...props}
      className={joinClasses(
        "rounded-card border border-midnight-border bg-card-surface p-card",
        elevated && "bg-elevated-panel shadow-panel",
        className,
      )}
    >
      {children}
    </Component>
  );
}

export function Divider({ className, ...props }) {
  return (
    <hr
      {...props}
      className={joinClasses("border-0 border-t border-midnight-border", className)}
    />
  );
}

export function LoadingIndicator({
  label = "Memuat",
  className,
  ...props
}) {
  return (
    <span
      {...props}
      role="status"
      className={joinClasses("inline-flex items-center gap-2", className)}
    >
      <span
        aria-hidden="true"
        className="size-4 animate-spin rounded-full border-2 border-accent-primary border-r-transparent motion-reduce:animate-none"
      />
      <span className="sr-only">{label}</span>
    </span>
  );
}
