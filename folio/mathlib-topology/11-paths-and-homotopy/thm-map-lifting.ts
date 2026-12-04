import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:map-lifting",
  "title": "Lifting maps from simply connected spaces",
  "uses": [
    "thm:path-lifting"
  ],
  "lean": {
    "ref": "mathlib:IsCoveringMap.existsUnique_continuousMap_lifts",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
