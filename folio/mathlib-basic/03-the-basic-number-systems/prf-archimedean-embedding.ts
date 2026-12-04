import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:archimedean-embedding",
  "uses": [
    "thm:archimedean-embedding"
  ],
  "lean": {
    "ref": "mathlib:Archimedean.exists_orderAddMonoidHom_real_injective",
    "validation": "external"
  },
  "of": "thm:archimedean-embedding"
});
