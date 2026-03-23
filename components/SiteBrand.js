import Image from "next/image";
import Link from "next/link";

export default function SiteBrand({ href = "/", onClick, className = "", priority = false }) {
  const brandClassName = className ? `navbar__brand ${className}` : "navbar__brand";

  return (
    <Link href={href} className={brandClassName} onClick={onClick} aria-label="Home">
      <Image
        src="/images/Logo.jpg"
        alt="Site logo"
        width={154}
        height={48}
        priority={priority}
        className="navbar__brandLogo"
      />
    </Link>
  );
}
