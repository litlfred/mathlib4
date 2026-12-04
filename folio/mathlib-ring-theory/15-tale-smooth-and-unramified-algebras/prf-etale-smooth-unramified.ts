import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:etale-smooth-unramified",
  "uses": [
    "thm:etale-smooth-unramified"
  ],
  "lean": {
    "ref": "mathlib:RingHom.etale_iff_formallyUnramified_and_smooth",
    "validation": "external"
  },
  "of": "thm:etale-smooth-unramified"
});
