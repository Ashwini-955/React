import { useState } from "react";
import { tab_content } from "../../data";
import TabButton from "../TabButton/TabButton.jsx";
export default function Examples() {
    const [selectedTopic, setSelectedTopic] = useState("component");
    
      function handleSelect(selectedButton) {
        setSelectedTopic(selectedButton);
      }
    
    return(
        <>
            <section id="tab">
                      <h2>Examples</h2>
                      <ul>
                        <li>
                          <TabButton onSelect={() => handleSelect("component")}>
                            Components
                          </TabButton>
                          <TabButton onSelect={() => handleSelect("props")}>
                            Props
                          </TabButton>
                          <TabButton onSelect={() => handleSelect("state")}>
                            State
                          </TabButton>
                          <TabButton onSelect={() => handleSelect("jsx")}>
                            JSX
                          </TabButton>
                        </li>
                      </ul>
                    </section>
            
                    {/* Tab Content */}
                    <section id="tab-content">
                      <h2>{tab_content[selectedTopic].title}</h2>
                      <p>{tab_content[selectedTopic].data}</p>
                    </section>
        </>
    )
}