import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:archimedean-embedding",
  "title": "Hölder embedding of archimedean groups",
  "uses": [
    "thm:real-lub"
  ],
  "lean": {
    "ref": "mathlib:Archimedean.exists_orderAddMonoidHom_real_injective",
    "validation": "external"
  },
  "proofs": [
    "prf:archimedean-embedding"
  ],
  "tags": [
    "key-result"
  ]
});
