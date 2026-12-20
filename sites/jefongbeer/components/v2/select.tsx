import type { SelectHTMLAttributes } from "react";

type Option = { value: string; label: string };

type Props = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  options: Option[];
  hint?: string;
};

export function Select({ label, options, hint, id, ...props }: Props) {
  const fieldId = id ?? props.name ?? label;
  const hintId = hint ? `${fieldId}-hint` : undefined;

  return (
    <label className="fbv2-field" htmlFor={fieldId}>
      <span className="fbv2-label">{label}</span>
      <select id={fieldId} className="fbv2-select" aria-describedby={hintId} {...props}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {hint ? (
        <span id={hintId} className="fbv2-help">
          {hint}
        </span>
      ) : null}
    </label>
  );
}
