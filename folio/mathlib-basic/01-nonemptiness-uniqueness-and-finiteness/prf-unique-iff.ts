import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:unique-iff",
  "uses": [
    "thm:unique-iff"
  ],
  "lean": {
    "ref": "mathlib:unique_iff_subsingleton_and_nonempty",
    "validation": "external"
  },
  "of": "thm:unique-iff"
});
