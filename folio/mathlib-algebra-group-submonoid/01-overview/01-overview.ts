import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Overview",
  label: "chap:sm-overview",
  tabLabel: "1",
  sections: [
    section({"title": "Overview", "label": "sec:sm-overview", "blocks": ["sm-intro", "sm-reading-order"]}),
  ],
});
