import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:liouville",
  "uses": [
    "thm:liouville"
  ],
  "lean": {
    "ref": "mathlib:isLiouville_of_finiteDimensional",
    "validation": "external"
  },
  "of": "thm:liouville"
});
