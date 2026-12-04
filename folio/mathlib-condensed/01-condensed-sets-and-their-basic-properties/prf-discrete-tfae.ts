import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:discrete-tfae",
  "uses": [
    "thm:discrete-tfae"
  ],
  "lean": {
    "ref": "mathlib:CondensedSet.isDiscrete_tfae",
    "validation": "external"
  },
  "of": "thm:discrete-tfae"
});
