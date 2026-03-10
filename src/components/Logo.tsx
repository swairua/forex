import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export const Logo = ({ size = "md", className = "" }: LogoProps) => {
  const { theme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const sizeClasses = {
    sm: "h-8 w-auto",
    md: "h-10 w-auto",
    lg: "h-16 w-auto",
  };

  // Determine the actual theme being used
  const currentTheme = theme === "system" ? systemTheme : theme;

  // Use white logo for dark theme, black logo for light theme
  const logoSrc = currentTheme === "dark"
    ? "https://cdn.builder.io/api/v1/image/assets%2Fd476f7d214e64b3786cf9571f2fca601%2F9e78c34f228749bc89676fcad48192e6?format=webp&width=800&height=1200"
    : "https://cdn.builder.io/api/v1/image/assets%2Fd476f7d214e64b3786cf9571f2fca601%2Fe22b7f14ba1a4a21a0bcfe8f8aabca7a?format=webp&width=800&height=1200";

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
