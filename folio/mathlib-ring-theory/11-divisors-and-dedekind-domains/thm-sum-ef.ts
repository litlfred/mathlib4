import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:sum-ef",
  "title": "The fundamental identity $\\sum e_i f_i = n$",
  "uses": [
    "thm:ideal-factorisation",
    "thm:chinese-remainder"
  ],
  "lean": {
    "ref": "mathlib:Ideal.sum_ramification_inertia_eq_finrank",
    "validation": "external"
  },
  "proofs": [
    "prf:sum-ef"
  ],
  "tags": [
    "key-result"
  ]
});
