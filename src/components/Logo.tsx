import { useEffect, useState } from "react";

interface LogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

export const Logo = ({ size = "md", className = "" }: LogoProps) => {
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

  // KenneDyne Spot brand logo
  const logoSrc = "https://cdn.builder.io/api/v1/image/assets%2Fd476f7d214e64b3786cf9571f2fca601%2Fa17ffa705b254dc9a91abfe7f3474338?format=webp&width=800&height=1200";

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
