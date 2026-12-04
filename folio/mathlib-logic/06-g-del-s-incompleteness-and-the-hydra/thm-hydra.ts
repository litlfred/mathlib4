import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:hydra",
  "title": "Every hydra game terminates",
  "uses": [],
  "lean": {
    "ref": "mathlib:WellFounded.cutExpand",
    "validation": "external"
  },
  "proofs": [
    "prf:hydra"
  ],
  "tags": [
    "key-result"
  ]
});
