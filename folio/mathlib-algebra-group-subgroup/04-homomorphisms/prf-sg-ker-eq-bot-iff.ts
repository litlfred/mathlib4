import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:sg-ker-eq-bot-iff",
  "uses": [
    "lem:sg-ker-eq-bot-iff"
  ],
  "lean": {
    "ref": "mathlib:MonoidHom.ker_eq_bot_iff",
    "validation": "external"
  },
  "of": "lem:sg-ker-eq-bot-iff"
});
