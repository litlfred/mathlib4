import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:singular-homotopy",
  "uses": [
    "thm:singular-homotopy"
  ],
  "lean": {
    "ref": "mathlib:TopCat.Homotopy.congr_homologyMap_singularChainComplexFunctor",
    "validation": "external"
  },
  "of": "thm:singular-homotopy"
});
