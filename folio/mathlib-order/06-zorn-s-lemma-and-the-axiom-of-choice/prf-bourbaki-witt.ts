import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:bourbaki-witt",
  "uses": [
    "thm:bourbaki-witt"
  ],
  "lean": {
    "ref": "mathlib:ChainCompletePartialOrder.nonempty_fixedPoints_of_inflationary",
    "validation": "external"
  },
  "of": "thm:bourbaki-witt"
});
