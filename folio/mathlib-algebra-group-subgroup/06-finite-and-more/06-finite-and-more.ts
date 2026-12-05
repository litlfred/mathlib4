import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Finite subgroups and other modules",
  label: "chap:sg-finite-and-more",
  tabLabel: "6",
  sections: [
    section({"title": "Finite subgroups", "label": "sec:sg-finite", "blocks": ["sg-fin-1", "lem-sg-eq-top-of-card-eq", "prf-sg-eq-top-of-card-eq", "sg-fin-2"]}),
    section({"title": "Other modules", "label": "sec:sg-more", "blocks": ["sg-more-1"]}),
  ],
});
