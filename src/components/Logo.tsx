import logoIcon from "@/assets/logo-icon.svg";
import logo from "@/assets/logo.svg";

interface LogoProps {
  variant?: "icon" | "full";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export const Logo = ({ variant = "icon", size = "md", className = "" }: LogoProps) => {
  const sizeClasses = {
    sm: "h-7 w-7",
    md: "h-9 w-9",
    lg: "h-12 w-12",
  };

  const logoSrc = variant === "icon" ? logoIcon : logo;

  return (
    <img
      src={logoSrc}
      alt="KenneDyne Spot Logo"
      className={`${sizeClasses[size]} ${className}`}
    />
  );
};
