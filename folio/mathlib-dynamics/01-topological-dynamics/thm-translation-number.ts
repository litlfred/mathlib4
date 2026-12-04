import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:translation-number",
  "title": "The translation number",
  "uses": [],
  "lean": {
    "ref": "mathlib:CircleDeg1Lift.tendsto_translationNumber",
    "validation": "external"
  },
  "proofs": [
    "prf:translation-number"
  ],
  "tags": [
    "key-result"
  ]
});
