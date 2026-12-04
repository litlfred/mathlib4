import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:path-lifting",
  "uses": [
    "thm:path-lifting"
  ],
  "lean": {
    "ref": "mathlib:IsCoveringMap.exists_path_lifts",
    "validation": "external"
  },
  "of": "thm:path-lifting"
});
