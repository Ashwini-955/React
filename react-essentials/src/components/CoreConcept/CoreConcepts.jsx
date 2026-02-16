import { core_concepts } from "../../data.js";
import CoreConcept from "./CoreConcept.jsx";
export default function CoreConcepts() {
  return (
        <section id="core-concepts">
          <h2>Core Concepts</h2>
          <ul>
            {core_concepts.map((concept) => (
            <CoreConcept key={concept.title} {...concept} />
  ))}
          </ul>
        </section>
    );
}