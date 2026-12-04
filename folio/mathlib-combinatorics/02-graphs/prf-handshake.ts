import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:handshake",
  "uses": [
    "thm:handshake"
  ],
  "lean": {
    "ref": "mathlib:SimpleGraph.sum_degrees_eq_twice_card_edges",
    "validation": "external"
  },
  "of": "thm:handshake"
});
