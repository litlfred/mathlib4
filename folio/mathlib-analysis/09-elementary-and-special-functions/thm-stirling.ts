import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:stirling",
  "title": "Stirling's formula",
  "uses": [
    "thm:wallis"
  ],
  "lean": {
    "ref": "mathlib:Stirling.tendsto_stirlingSeq_sqrt_pi",
    "validation": "external"
  },
  "proofs": [
    "prf:stirling"
  ],
  "tags": [
    "key-result"
  ]
});
