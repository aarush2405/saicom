import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * One button, four voices. The gold fill is reserved for the single most
 * important action on any given screen — if two are on screen, one is wrong.
 */
const button = cva(
  [
    "group relative inline-flex items-center justify-center gap-2.5",
    "font-sans font-medium tracking-[-0.01em] whitespace-nowrap",
    "rounded-full transition-[color,background-color,border-color,transform,box-shadow]",
    "duration-500 ease-[var(--ease-out-expo)]",
    "active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50",
  ],
  {
    variants: {
      variant: {
        primary:
          "bg-ink text-white hover:bg-ink-700 hover:shadow-[var(--shadow-lifted)]",
        gold: "bg-gold text-ink hover:bg-gold-bright hover:shadow-[var(--shadow-gold)]",
        outline:
          "border border-line-strong text-ink hover:border-ink hover:bg-ink hover:text-white",
        "outline-invert":
          "border border-white/25 text-white hover:border-white hover:bg-white hover:text-ink",
        ghost: "text-ink hover:text-gold-deep",
      },
      size: {
        sm: "h-10 px-5 text-[0.8125rem]",
        md: "h-12 px-7 text-[0.875rem]",
        lg: "h-14 px-9 text-[0.9375rem]",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type ButtonProps = VariantProps<typeof button> & {
  className?: string;
  children: React.ReactNode;
};

type ButtonLinkProps = ButtonProps &
  Omit<React.ComponentProps<typeof Link>, "className" | "children">;

export function ButtonLink({
  variant,
  size,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link className={cn(button({ variant, size }), className)} {...props}>
      {children}
    </Link>
  );
}

type NativeButtonProps = ButtonProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

export function Button({
  variant,
  size,
  className,
  children,
  ...props
}: NativeButtonProps) {
  return (
    <button className={cn(button({ variant, size }), className)} {...props}>
      {children}
    </button>
  );
}

export { button as buttonVariants };
