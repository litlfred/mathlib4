import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:grouplike-independent",
  "title": "Group-like elements are linearly independent",
  "uses": [
    "def:ideal"
  ],
  "lean": {
    "ref": "mathlib:linearIndepOn_isGroupLikeElem",
    "validation": "external"
  },
  "proofs": [
    "prf:grouplike-independent"
  ],
  "tags": [
    "key-result"
  ]
});
