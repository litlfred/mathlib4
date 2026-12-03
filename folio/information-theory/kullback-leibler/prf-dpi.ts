import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:dpi",
  "uses": [
    "thm:dpi"
  ],
  "lean": {
    "ref": "mathlib:InformationTheory.klDiv_map_le",
    "validation": "external"
  },
  "of": "thm:dpi"
});
