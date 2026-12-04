import { example } from "../../schema/builders";

export default example({
  "label": "ex:constant-presheaf",
  "title": "The constant presheaf is not a sheaf",
  "interprets": "thm:sheafification",
  "uses": [
    "thm:sheafification"
  ]
});
