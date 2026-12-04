import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:burali-forti-zfc",
  "uses": [
    "thm:burali-forti-zfc"
  ],
  "lean": {
    "ref": "mathlib:ZFSet.isOrdinal_notCMem_univ",
    "validation": "external"
  },
  "of": "thm:burali-forti-zfc"
});
