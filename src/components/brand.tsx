import { BrandSeal } from "./brand-seal";

export function Brand() {
  return (
    <a className="brand" href="/" aria-label="IRES home">
      <BrandSeal />
      <span className="brand-name">
        <b>IRES</b>
        <small>Innovative Rammed Earth Solutions</small>
      </span>
    </a>
  );
}
