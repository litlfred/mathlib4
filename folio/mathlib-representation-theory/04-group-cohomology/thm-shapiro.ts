import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:shapiro",
  "title": "Shapiro’s lemma",
  "uses": [
    "thm:coind-adjoint",
    "def:group-cohomology"
  ],
  "lean": {
    "ref": "mathlib:groupCohomology.coindIso",
    "validation": "external"
  },
  "proofs": [
    "prf:shapiro"
  ],
  "tags": [
    "key-result"
  ]
});
