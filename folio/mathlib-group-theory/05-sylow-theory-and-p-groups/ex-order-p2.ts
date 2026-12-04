import { example } from "../../schema/builders";

export default example({
  "label": "ex:order-p2",
  "title": "Groups of order $p^2$ are commutative",
  "interprets": "thm:p-group-center",
  "uses": [
    "thm:p-group-center"
  ]
});
