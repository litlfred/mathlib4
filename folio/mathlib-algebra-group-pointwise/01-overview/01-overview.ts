import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Overview",
  label: "chap:pw-overview",
  tabLabel: "1",
  sections: [
    section({"title": "Overview", "label": "sec:pw-overview", "blocks": ["pw-intro", "pw-reading-order"]}),
  ],
});
