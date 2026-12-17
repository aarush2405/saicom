import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonStyles = cva(
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-control px-5 text-base font-medium transition-colors active:translate-y-px",
  {
    variants: {
      variant: {
        primary: "bg-navy text-white hover:bg-navy-hover",
        outline: "border border-line-strong bg-paper text-ink hover:border-navy hover:bg-mist",
        invert: "bg-white text-navy hover:bg-mist-2",
        "outline-invert": "border border-white/35 text-white hover:border-white hover:bg-white/10",
      },
    },
    defaultVariants: { variant: "primary" },
  },
);

type Props = VariantProps<typeof buttonStyles> &
  Omit<React.ComponentProps<typeof Link>, "href"> & { href: string };

/** Internal routes use the router; tel:, mailto: and https: are plain anchors. */
export function ButtonLink({ href, variant, className, children, ...rest }: Props) {
  const classes = cn(buttonStyles({ variant }), className);
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }
  const external = href.startsWith("https://");
  return (
    <a
      href={href}
      className={classes}
      {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
    >
      {children}
    </a>
  );
}
