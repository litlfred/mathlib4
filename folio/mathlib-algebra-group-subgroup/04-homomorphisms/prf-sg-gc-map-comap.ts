import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:sg-gc-map-comap",
  "uses": [
    "thm:sg-gc-map-comap"
  ],
  "lean": {
    "ref": "mathlib:Subgroup.gc_map_comap",
    "validation": "external"
  },
  "of": "thm:sg-gc-map-comap"
});
