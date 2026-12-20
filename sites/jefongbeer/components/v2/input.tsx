import type { InputHTMLAttributes } from "react";

type Props = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  hint?: string;
  error?: string;
};

export function Input({ label, hint, error, id, ...props }: Props) {
  const fieldId = id ?? props.name ?? label;
  const hintId = hint ? `${fieldId}-hint` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;

  return (
    <label className="fbv2-field" htmlFor={fieldId}>
      <span className="fbv2-label">{label}</span>
      <input
        id={fieldId}
        className="fbv2-input"
        aria-invalid={error ? true : undefined}
        aria-describedby={[hintId, errorId].filter(Boolean).join(" ") || undefined}
        {...props}
      />
      {hint ? (
        <span id={hintId} className="fbv2-help">
          {hint}
        </span>
      ) : null}
      {error ? (
        <span id={errorId} className="fbv2-error-text">
          {error}
        </span>
      ) : null}
    </label>
  );
}
