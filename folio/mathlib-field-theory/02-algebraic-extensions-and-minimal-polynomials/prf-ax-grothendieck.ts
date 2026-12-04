import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:ax-grothendieck",
  "uses": [
    "thm:ax-grothendieck"
  ],
  "lean": {
    "ref": "mathlib:ax_grothendieck_univ",
    "validation": "external"
  },
  "of": "thm:ax-grothendieck"
});
