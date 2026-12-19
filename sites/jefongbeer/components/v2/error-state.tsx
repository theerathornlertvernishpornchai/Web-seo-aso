import type { ReactNode } from "react";

type Props = {
  title: string;
  description: string;
  action?: ReactNode;
};

export function ErrorState({ title, description, action }: Props) {
  return (
    <div className="fbv2-state" role="alert">
      <h3>{title}</h3>
      <p>{description}</p>
      {action}
    </div>
  );
}
