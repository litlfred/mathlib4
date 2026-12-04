import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:countable-injective",
  "uses": [
    "thm:countable-injective"
  ],
  "lean": {
    "ref": "mathlib:Function.Injective.countable",
    "validation": "external"
  },
  "of": "thm:countable-injective"
});
