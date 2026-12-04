import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:bipartite-odd-cycle",
  "uses": [
    "thm:bipartite-odd-cycle"
  ],
  "lean": {
    "ref": "mathlib:SimpleGraph.isBipartite_iff_forall_walk_even_length",
    "validation": "external"
  },
  "of": "thm:bipartite-odd-cycle"
});
