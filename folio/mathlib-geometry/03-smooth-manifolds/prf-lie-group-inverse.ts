import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:lie-group-inverse",
  "uses": [
    "thm:lie-group-inverse"
  ],
  "lean": {
    "ref": "mathlib:contMDiff_inv",
    "validation": "external"
  },
  "of": "thm:lie-group-inverse"
});
