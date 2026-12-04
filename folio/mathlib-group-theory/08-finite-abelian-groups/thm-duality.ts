import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:duality",
  "title": "Finite abelian groups are self-dual",
  "uses": [
    "thm:structure"
  ],
  "lean": {
    "ref": "mathlib:CommGroup.monoidHom_mulEquiv_of_hasEnoughRootsOfUnity",
    "validation": "external"
  },
  "proofs": [
    "prf:duality"
  ],
  "tags": [
    "key-result"
  ]
});
