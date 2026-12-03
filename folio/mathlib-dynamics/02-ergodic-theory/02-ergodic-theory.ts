import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Ergodic theory",
  label: "chap:02-ergodic-theory",
  tabLabel: "2",
  sections: [
    section({"title": "Overview", "label": "sec:02-ergodic-theory-overview", "blocks": ["02-ergodic-theory-overview"]}),
    section({"title": "Definitions", "label": "sec:02-ergodic-theory-definitions", "blocks": ["def-ergodic"]}),
    section({"title": "Modules", "label": "sec:02-ergodic-theory-modules", "blocks": ["02-ergodic-theory-modules"]}),
  ],
});
