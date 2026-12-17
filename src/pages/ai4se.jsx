import React from "react";
import Layout from "@theme/Layout";
import ResearchArea from "../components/ResearchArea";
import { ResearchAreas } from "../../content/ResearchAreas";

const area = ResearchAreas["agentic-software-engineering"];

export default function AgenticSoftwareEngineering() {
  return (
    <Layout title={area.title} description={area.question}>
      <ResearchArea area={area} />
    </Layout>
  );
}
