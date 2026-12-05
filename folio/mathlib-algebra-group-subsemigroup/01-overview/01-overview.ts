import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Overview",
  label: "chap:ss-overview",
  tabLabel: "1",
  sections: [
    section({"title": "Overview", "label": "sec:ss-overview", "blocks": ["ss-intro", "ss-reading-order"]}),
  ],
});
