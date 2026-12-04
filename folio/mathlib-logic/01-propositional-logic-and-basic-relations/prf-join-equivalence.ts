import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:join-equivalence",
  "uses": [
    "thm:join-equivalence"
  ],
  "lean": {
    "ref": "mathlib:Relation.equivalence_join_reflTransGen",
    "validation": "external"
  },
  "of": "thm:join-equivalence"
});
