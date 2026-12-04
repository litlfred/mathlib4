import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:liouville",
  "uses": [
    "thm:liouville"
  ],
  "lean": {
    "ref": "mathlib:Liouville.transcendental",
    "validation": "external"
  },
  "of": "thm:liouville"
});
