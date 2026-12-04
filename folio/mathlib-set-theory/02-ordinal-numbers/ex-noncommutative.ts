import { example } from "../../schema/builders";

export default example({
  "label": "ex:noncommutative",
  "title": "Ordinal arithmetic is not commutative",
  "interprets": "thm:ordinal-division",
  "uses": [
    "thm:ordinal-division"
  ]
});
