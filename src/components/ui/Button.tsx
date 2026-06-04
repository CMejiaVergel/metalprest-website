import Link from "next/link";

type ButtonVariant = "primary" | "secondary" | "outline-dark" | "outline-light" | "whatsapp";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: ButtonVariant;
  className?: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
  type?: "button" | "submit";
}

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-dark font-heading font-bold uppercase tracking-wider px-8 py-3 rounded-none hover:bg-primary-dark transition-all duration-300 inline-flex items-center gap-2",
  secondary:
    "border-2 border-white text-white font-heading font-semibold uppercase tracking-wider px-8 py-3 rounded-none hover:bg-white hover:text-dark transition-all duration-300 inline-flex items-center gap-2",
  "outline-dark":
    "border-2 border-dark text-dark font-heading font-semibold uppercase tracking-wider px-8 py-3 rounded-none hover:bg-dark hover:text-primary transition-all duration-300 inline-flex items-center gap-2",
  "outline-light":
    "border-2 border-primary text-primary font-heading font-semibold uppercase tracking-wider px-8 py-3 rounded-none hover:bg-primary hover:text-dark transition-all duration-300 inline-flex items-center gap-2",
  whatsapp:
    "bg-[#25D366] text-white font-heading font-bold uppercase tracking-wider px-8 py-3 rounded-none hover:bg-[#20BD5A] transition-all duration-300 inline-flex items-center gap-2 shadow-lg",
};

export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
  target,
  rel,
  onClick,
  type = "button",
}: ButtonProps) {
  const base = variants[variant];
  const classes = `${base} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes} target={target} rel={rel}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick}>
      {children}
    </button>
  );
}
