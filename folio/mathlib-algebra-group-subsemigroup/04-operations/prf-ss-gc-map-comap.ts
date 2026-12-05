import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:ss-gc-map-comap",
  "uses": [
    "thm:ss-gc-map-comap"
  ],
  "lean": {
    "ref": "mathlib:Subsemigroup.gc_map_comap",
    "validation": "external"
  },
  "of": "thm:ss-gc-map-comap"
});
