import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:ideal-factorisation",
  "title": "Unique factorisation of ideals",
  "uses": [
    "thm:dedekind-invertible",
    "def:prime-ideal"
  ],
  "lean": {
    "ref": "mathlib:Ideal.uniqueFactorizationMonoid",
    "validation": "external"
  },
  "proofs": [
    "prf:ideal-factorisation"
  ],
  "tags": [
    "key-result"
  ]
});
