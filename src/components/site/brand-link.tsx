import Link from "next/link";
export function BrandLink() {
  return (
    <Link className="logo" href="/#top" aria-label="VAJREX home">
      <svg
        className="brand-mark"
        viewBox="0 0 242 48"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        focusable="false"
      >
        <path fill="currentColor" d="M1 3H13L29 33L22 45Z M25 3H46L35.5 23Z" />
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="4.5"
          strokeLinejoin="bevel"
          strokeLinecap="square"
        >
          <path d="M60 9L73 37L86 9 M91 37L103 9L115 37 M96 26H110 M120 32L125 37H134L139 32V9 M149 37V9H163L169 15V20L163 25H149 M159 25L170 37 M197 9H180V37H197 M180 23H193 M207 9L230 37 M230 9L207 37" />
        </g>
      </svg>
    </Link>
  );
}
