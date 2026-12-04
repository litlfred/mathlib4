import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:gamma-factorial",
  "title": "The Gamma function interpolates the factorial",
  "uses": [],
  "lean": {
    "ref": "mathlib:Real.Gamma_nat_eq_factorial",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
