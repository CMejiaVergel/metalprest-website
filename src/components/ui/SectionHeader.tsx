interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  light?: boolean;
  center?: boolean;
  className?: string;
}

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  light = false,
  center = true,
  className = "",
}: SectionHeaderProps) {
  return (
    <div
      className={`mb-16 ${center ? "text-center" : ""} ${light ? "text-white" : ""} ${className}`}
    >
      {eyebrow && (
        <span className="text-primary font-body font-medium text-sm uppercase tracking-[3px]">
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-heading font-bold text-4xl md:text-5xl lg:text-6xl mt-2 ${light ? "text-white" : "text-dark"}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 max-w-2xl ${center ? "mx-auto" : ""} text-lg ${light ? "text-gray-mid" : "text-gray-mid"}`}>
          {subtitle}
        </p>
      )}
      <div
        className={`w-[60px] h-[3px] bg-primary mt-6 ${center ? "mx-auto" : ""}`}
      />
    </div>
  );
}
