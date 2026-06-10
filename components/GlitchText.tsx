type GlitchTextProps = {
  text: string;
  as?: "span" | "strong";
  active?: boolean;
  className?: string;
};

export default function GlitchText({
  text,
  as = "span",
  active = false,
  className = ""
}: GlitchTextProps) {
  const Component = as;

  return (
    <Component className={`glitch-text ${className}`} data-active={active} data-text={text}>
      {text}
    </Component>
  );
}
