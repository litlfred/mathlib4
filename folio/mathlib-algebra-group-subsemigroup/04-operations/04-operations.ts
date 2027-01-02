import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Images, inverse images and products",
  label: "chap:ss-operations",
  tabLabel: "4",
  sections: [
    section({"title": "Operations", "label": "sec:ss-operations", "blocks": ["ss-op-1", "thm-ss-gc-map-comap", "prf-ss-gc-map-comap", "ss-op-2", "ss-op-3"]}),
  ],
});
