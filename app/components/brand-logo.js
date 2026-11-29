import Image from "next/image";

export default function BrandLogo({ className = "", sizes = "42px", priority = false }) {
  return (
    <Image
      className={`brand-logo ${className}`.trim()}
      src="/images/logo.png"
      alt="MF monogram"
      width={1536}
      height={1024}
      sizes={sizes}
      priority={priority}
    />
  );
}
