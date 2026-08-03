import { cn } from "@/lib/utils";

type ContainerProps = React.HTMLAttributes<HTMLDivElement> & {
  /** `wide` for full-bleed grids, `narrow` for reading measure. */
  size?: "default" | "wide" | "narrow";
};

const sizes = {
  default: "max-w-[86rem]",
  wide: "max-w-[104rem]",
  narrow: "max-w-[62rem]",
} as const;

/** Horizontal gutter and max width. Every section sits inside one of these. */
export function Container({
  size = "default",
  className,
  children,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn("mx-auto w-full px-6 sm:px-8 lg:px-12", sizes[size], className)}
      {...props}
    >
      {children}
    </div>
  );
}
