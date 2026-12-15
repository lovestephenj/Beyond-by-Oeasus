import { cn } from "@/lib/utils";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "outline" | "danger";
  size?: "sm" | "md" | "lg";
};

export function Button({ className, variant = "primary", size = "md", ...props }: Props) {
  const variants = {
    primary: "bg-signal text-bg hover:brightness-110 border-transparent",
    secondary: "bg-surface-2 text-text border-border hover:border-border-strong",
    ghost: "bg-transparent text-muted border-transparent hover:text-text hover:bg-[var(--hover-wash)]",
    outline: "bg-transparent text-text border-border-strong hover:border-signal hover:text-signal",
    danger: "bg-danger/90 text-white border-transparent hover:bg-danger",
  };
  const sizes = {
    sm: "h-8 px-3 text-xs",
    md: "h-10 px-4 text-sm",
    lg: "h-12 px-5 text-base",
  };
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg border font-medium transition duration-300 ease-expo disabled:opacity-40",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  );
}
