import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:unique-exists-unique",
  "uses": [
    "thm:unique-exists-unique"
  ],
  "lean": {
    "ref": "mathlib:unique_iff_existsUnique",
    "validation": "external"
  },
  "of": "thm:unique-exists-unique"
});
