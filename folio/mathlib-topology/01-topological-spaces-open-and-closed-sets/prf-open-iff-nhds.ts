import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:open-iff-nhds",
  "uses": [
    "thm:open-iff-nhds"
  ],
  "lean": {
    "ref": "mathlib:isOpen_iff_mem_nhds",
    "validation": "external"
  },
  "of": "thm:open-iff-nhds"
});
