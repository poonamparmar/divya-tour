import logo from "@/assets/DivyaTour.webp";
import { Link } from "react-router-dom";

export const Logo = ({ variant = "dark" }: { variant?: "dark" | "light" }) => (
  <Link to="/" className="flex items-center gap-3 group" aria-label="Divya Tour — Home">
    <span className="inline-flex items-center justify-center rounded-lg overflow-hidden">
      <img
        src={logo}
        alt="Divya Tour — Sacred Ujjain Yatra"
        className="h-10 md:h-12 w-auto"
      />
    </span>
  </Link>
);