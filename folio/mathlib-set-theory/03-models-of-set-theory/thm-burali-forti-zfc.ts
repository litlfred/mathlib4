import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:burali-forti-zfc",
  "title": "The Burali-Forti paradox in ZFC",
  "uses": [
    "thm:universe-not-set"
  ],
  "lean": {
    "ref": "mathlib:ZFSet.isOrdinal_notCMem_univ",
    "validation": "external"
  },
  "proofs": [
    "prf:burali-forti-zfc"
  ],
  "tags": [
    "key-result"
  ]
});
