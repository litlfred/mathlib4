import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:path-lifting",
  "title": "Path lifting for covering maps",
  "uses": [],
  "lean": {
    "ref": "mathlib:IsCoveringMap.exists_path_lifts",
    "validation": "external"
  },
  "proofs": [
    "prf:path-lifting"
  ],
  "tags": [
    "key-result"
  ]
});
