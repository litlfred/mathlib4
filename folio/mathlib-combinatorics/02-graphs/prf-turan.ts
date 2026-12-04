import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:turan",
  "uses": [
    "thm:turan"
  ],
  "lean": {
    "ref": "mathlib:SimpleGraph.isTuranMaximal_iff_nonempty_iso_turanGraph",
    "validation": "external"
  },
  "of": "thm:turan"
});
