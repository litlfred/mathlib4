import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:root-sum",
  "uses": [
    "thm:root-sum"
  ],
  "lean": {
    "ref": "mathlib:RootPairing.root_add_root_mem_of_pairingIn_neg",
    "validation": "external"
  },
  "of": "thm:root-sum"
});
