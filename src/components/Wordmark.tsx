import { Link } from "react-router-dom";
import logoMark from "../assets/logo-mark.png";

interface WordmarkProps {
  tone?: "dark" | "light";
  onClick?: () => void;
}

const Wordmark = ({ tone = "dark", onClick }: WordmarkProps) => {
  const light = tone === "light";
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label="KindCare Health Services home"
      className="flex items-center gap-2.5"
    >
      {/* On the dark footer the teal mark sits on a white disc so it stays legible. */}
      <span
        className={`grid shrink-0 place-items-center ${
          light ? "size-9 rounded-full bg-white" : "size-9"
        }`}
        aria-hidden="true"
      >
        <img
          src={logoMark}
          alt=""
          width={137}
          height={128}
          className={light ? "h-6 w-auto" : "h-8 w-auto"}
        />
      </span>
      <span
        className={`font-serif text-[22px] leading-none tracking-[-0.03em] ${
          light ? "text-bg" : "text-fg"
        }`}
      >
        KindCare
      </span>
      <span
        className={`mt-0.5 hidden text-[11px] font-medium tracking-[0.08em] uppercase sm:inline ${
          light ? "text-bg/60" : "text-muted"
        }`}
      >
        Health Services
      </span>
    </Link>
  );
};

export default Wordmark;
