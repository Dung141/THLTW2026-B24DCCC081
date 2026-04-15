import { useState } from "react";
import { Tabs } from "antd";
import Home from "./Home";
import Itinerary from "./Itinerary";
import Budget from "./Budget";
import Admin from "./Admin";
import { destinations as initialDestinations } from "./data";

export default function TH06() {
  const [destinations, setDestinations] = useState(initialDestinations);
  const [itinerary, setItinerary] = useState([]);
  const budgetLimit = 2000;

  return (
    <div>
      <h1>TH06 - Ứng dụng lập kế hoạch du lịch</h1>
      <Tabs defaultActiveKey="explore" type="card">
        <Tabs.TabPane tab="Khám phá" key="explore">
          <Home
            destinations={destinations}
            onAddToItinerary={(destination) => {
              if (!itinerary.some((item) => item.id === destination.id)) {
                setItinerary([...itinerary, destination]);
              }
            }}
          />
        </Tabs.TabPane>
        <Tabs.TabPane tab="Lịch trình" key="itinerary">
          <Itinerary
            destinations={destinations}
            itinerary={itinerary}
            setItinerary={setItinerary}
          />
        </Tabs.TabPane>
        <Tabs.TabPane tab="Ngân sách" key="budget">
          <Budget itinerary={itinerary} budgetLimit={budgetLimit} />
        </Tabs.TabPane>
        <Tabs.TabPane tab="Admin" key="admin">
          <Admin destinations={destinations} setDestinations={setDestinations} />
        </Tabs.TabPane>
      </Tabs>
    </div>
  );
}
