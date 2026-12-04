import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:riemann-lebesgue",
  "title": "The Riemann–Lebesgue lemma",
  "uses": [],
  "lean": {
    "ref": "mathlib:tendsto_integral_exp_inner_smul_cocompact",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
