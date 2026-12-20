import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "accent" | "ghost";

type Common = {
  variant?: Variant;
  children: ReactNode;
  className?: string;
};

type ButtonAsButton = Common &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    href?: undefined;
  };

type ButtonAsLink = Common & {
  href: string;
  disabled?: boolean;
};

function classes(variant: Variant, className?: string) {
  return ["fbv2-btn", `fbv2-btn-${variant}`, className].filter(Boolean).join(" ");
}

export function Button(props: ButtonAsButton | ButtonAsLink) {
  const variant = props.variant ?? "primary";
  const className = classes(variant, props.className);

  if ("href" in props && props.href) {
    if (props.disabled) {
      return (
        <span className={className} aria-disabled="true">
          {props.children}
        </span>
      );
    }
    return (
      <Link href={props.href} className={className}>
        {props.children}
      </Link>
    );
  }

  const { variant: _variant, className: _className, children, href: _href, ...rest } = props as ButtonAsButton;
  return (
    <button className={className} {...rest}>
      {children}
    </button>
  );
}
