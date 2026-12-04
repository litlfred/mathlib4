import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:duality",
  "uses": [
    "thm:duality"
  ],
  "lean": {
    "ref": "mathlib:CommGroup.monoidHom_mulEquiv_of_hasEnoughRootsOfUnity",
    "validation": "external"
  },
  "of": "thm:duality"
});
