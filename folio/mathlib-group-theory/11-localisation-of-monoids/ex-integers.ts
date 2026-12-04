import { example } from "../../schema/builders";

export default example({
  "label": "ex:integers",
  "title": "The integers from the natural numbers",
  "interprets": "thm:grothendieck-injective",
  "uses": [
    "thm:grothendieck-injective"
  ]
});
