import React from "react";
import Layout from "@theme/Layout";
import ResearchArea from "../components/ResearchArea";
import { ResearchAreas } from "../../content/ResearchAreas";

const area = ResearchAreas["software-supply-chain"];

export default function SoftwareSupplyChain() {
  return (
    <Layout title={area.title} description={area.question}>
      <ResearchArea area={area} />
    </Layout>
  );
}
