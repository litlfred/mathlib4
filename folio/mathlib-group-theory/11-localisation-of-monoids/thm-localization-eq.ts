import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:localization-eq",
  "title": "Equality of fractions in a cancellative monoid",
  "uses": [
    "def:subgroup"
  ],
  "lean": {
    "ref": "mathlib:Localization.mk_eq_mk_iff'",
    "validation": "external"
  },
  "proofs": [
    "prf:localization-eq"
  ],
  "tags": [
    "key-result"
  ]
});
