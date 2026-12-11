import { useId } from "react";

export function BrandSeal() {
  const id = useId();
  return (
    <span className="brand-seal" aria-hidden="true">
      <svg className="brand-seal-ring" viewBox="0 0 100 100">
        <defs>
          <path
            id={id}
            d="M50,50 m-40,0 a40,40 0 1,1 80,0 a40,40 0 1,1 -80,0"
          />
        </defs>
        <text>
          <textPath href={`#${id}`} textLength="250">
            INNOVATIVE · RAMMED EARTH · SOLUTIONS ·{" "}
          </textPath>
        </text>
      </svg>
      <img src="/assets/logo/ires-icon.svg" alt="" width={34} height={34} />
    </span>
  );
}
