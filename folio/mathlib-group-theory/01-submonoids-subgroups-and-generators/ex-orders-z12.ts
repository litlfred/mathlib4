import { example } from "../../schema/builders";

export default example({
  "label": "ex:orders-z12",
  "title": "Orders in a cyclic group of order twelve",
  "interprets": "thm:order-dvd-card",
  "uses": [
    "thm:order-dvd-card"
  ]
});
