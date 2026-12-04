import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:extra-degeneracy",
  "uses": [
    "thm:extra-degeneracy"
  ],
  "lean": {
    "ref": "mathlib:CategoryTheory.SimplicialObject.Augmented.ExtraDegeneracy.homotopyEquiv",
    "validation": "external"
  },
  "of": "thm:extra-degeneracy"
});
