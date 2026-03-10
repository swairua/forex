import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

interface LogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

export const Logo = ({ size = "md", className = "" }: LogoProps) => {
  const { theme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const sizeClasses = {
    sm: "h-10 w-auto",
    md: "h-14 w-auto",
    lg: "h-24 w-auto",
    xl: "h-32 w-auto",
  };

  // Determine the actual theme being used
  const currentTheme = theme === "system" ? systemTheme : theme;

  // Use white logo for dark theme, black logo for light theme
  const logoSrc = currentTheme === "dark"
    ? "https://cdn.builder.io/api/v1/image/assets%2Fd476f7d214e64b3786cf9571f2fca601%2F9e78c34f228749bc89676fcad48192e6?format=webp&width=800&height=1200"
    : "https://cdn.builder.io/api/v1/image/assets%2Fd476f7d214e64b3786cf9571f2fca601%2F54032416e3524160b4e2686049b42e2e?format=webp&width=800&height=1200";

  if (!mounted) {
    return (
      <div className={`${sizeClasses[size]} ${className}`} />
    );
  }

  return (
    <img
      src={logoSrc}
      alt="KenneDyne Spot Logo"
      className={`${sizeClasses[size]} ${className}`}
    />
  );
};
