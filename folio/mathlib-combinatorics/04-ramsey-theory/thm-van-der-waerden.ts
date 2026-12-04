import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:van-der-waerden",
  "title": "Van der Waerden’s theorem",
  "uses": [
    "thm:hales-jewett"
  ],
  "lean": {
    "ref": "mathlib:Combinatorics.exists_mono_homothetic_copy",
    "validation": "external"
  },
  "proofs": [
    "prf:van-der-waerden"
  ],
  "tags": [
    "key-result"
  ]
});
