import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:ord-connected-inter",
  "uses": [
    "thm:ord-connected-inter"
  ],
  "lean": {
    "ref": "mathlib:Set.OrdConnected.inter",
    "validation": "external"
  },
  "of": "thm:ord-connected-inter"
});
