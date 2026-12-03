import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Monads",
  label: "chap:06-monads",
  tabLabel: "6",
  sections: [
    section({"title": "Overview", "label": "sec:06-monads-overview", "blocks": ["06-monads-overview"]}),
    section({"title": "Definitions", "label": "sec:06-monads-definitions", "blocks": ["def-monad"]}),
    section({"title": "Modules", "label": "sec:06-monads-modules", "blocks": ["06-monads-modules"]}),
  ],
});
