import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:cantor",
  "uses": [
    "thm:cantor"
  ],
  "lean": {
    "ref": "mathlib:Function.cantor_surjective",
    "validation": "external"
  },
  "of": "thm:cantor"
});
