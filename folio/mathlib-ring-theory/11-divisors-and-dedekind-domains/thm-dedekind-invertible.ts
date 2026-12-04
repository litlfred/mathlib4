import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:dedekind-invertible",
  "title": "Dedekind domains are those with invertible ideals",
  "uses": [
    "def:dedekind-domain"
  ],
  "lean": {
    "ref": "mathlib:isDedekindDomain_iff_isDedekindDomainInv",
    "validation": "external"
  },
  "proofs": [
    "prf:dedekind-invertible"
  ],
  "tags": [
    "key-result"
  ]
});
