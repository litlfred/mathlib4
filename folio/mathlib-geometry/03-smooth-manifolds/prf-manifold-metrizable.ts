import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:manifold-metrizable",
  "uses": [
    "thm:manifold-metrizable"
  ],
  "lean": {
    "ref": "mathlib:Manifold.metrizableSpace",
    "validation": "external"
  },
  "of": "thm:manifold-metrizable"
});
