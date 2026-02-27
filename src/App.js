import React from "react";
import ChatSidebar from "./ChatSidebar";
import "./styles.css";
import "./styles.css";

function App() {
  return (
    <div className="app-container">
      <div id="mainContent" className="content">
        <h1>Climate Change Report</h1>

        <p>
          The projected population for 2050 is <strong>9.7 billion</strong>{" "}
          according to global research.
        </p>

        <p>
          Climate change affects crop yields due to rising temperature and
          unpredictable rainfall patterns.
        </p>

        <div className="section">
          <h2>Impact on Agriculture</h2>
          <p>
            Studies show that global crop yields may decline by 10–25% by 2050
            if warming continues.
          </p>
        </div>

        <div className="section">
          <h2>Sustainable Farming Solutions</h2>
          <ul>
            <li>Drip irrigation can improve water efficiency by up to 30%.</li>
            <li>Crop rotation increases soil fertility.</li>
            <li>
              Organic fertilizers help reduce dependency on chemical fertilizers.
            </li>
          </ul>
        </div>

        <div className="section">
          <h2>Global Statistics</h2>

          <div className="stats">
            <div className="card">
              <h3>Population 2050</h3>
              <p className="big">9.7 Billion</p>
            </div>

            <div className="card">
              <h3>Temperature Rise</h3>
              <p className="big">+1.1°C</p>
            </div>
          </div>

          <p>Global carbon emissions increased by 1.2% last year.</p>
          <p>
            The average global temperature has risen by 1.1°C since
            pre-industrial times.
          </p>
        </div>
      </div>

      <ChatSidebar />
    </div>
  );
}

export default App;