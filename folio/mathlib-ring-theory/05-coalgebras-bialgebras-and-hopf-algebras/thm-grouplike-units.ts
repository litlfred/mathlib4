import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:grouplike-units",
  "title": "Group-like elements of a Hopf algebra are units",
  "uses": [
    "thm:grouplike-independent"
  ],
  "lean": {
    "ref": "mathlib:IsGroupLikeElem.isUnit",
    "validation": "external"
  },
  "proofs": [
    "prf:grouplike-units"
  ],
  "tags": [
    "key-result"
  ]
});
