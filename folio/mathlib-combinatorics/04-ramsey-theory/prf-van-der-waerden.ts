import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:van-der-waerden",
  "uses": [
    "thm:van-der-waerden"
  ],
  "lean": {
    "ref": "mathlib:Combinatorics.exists_mono_homothetic_copy",
    "validation": "external"
  },
  "of": "thm:van-der-waerden"
});
