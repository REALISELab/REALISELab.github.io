import React from "react";
import Layout from "@theme/Layout";
import ResearchArea from "../components/ResearchArea";
import { ResearchAreas } from "../../content/ResearchAreas";

const area = ResearchAreas["performance-testing"];

export default function PerformanceTesting() {
  return (
    <Layout title={area.title} description={area.question}>
      <ResearchArea area={area} />
    </Layout>
  );
}
