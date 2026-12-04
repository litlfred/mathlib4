import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:join-equivalence",
  "title": "Joinability is an equivalence",
  "uses": [
    "thm:church-rosser"
  ],
  "lean": {
    "ref": "mathlib:Relation.equivalence_join_reflTransGen",
    "validation": "external"
  },
  "proofs": [
    "prf:join-equivalence"
  ],
  "tags": [
    "key-result"
  ]
});
