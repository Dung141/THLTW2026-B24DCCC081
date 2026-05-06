import Dashboard from "./Dashboard";
import Workout from "./Workout";
import Health from "./Health";
import Goal from "./Goal";
import Exercise from "./Exercise";

export default function TH08() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Ứng dụng thể dục</h1>
      <Dashboard />
      <Workout />
      <Health />
      <Goal />
      <Exercise />
    </div>
  );
}
