import { useState } from "react";
import LoginPage from "./pages/LoginPage";
import TaskPage from "./pages/TaskPage";

function App() {
  const [userId, setUserId] = useState(null);

  return (
    <div className="App">
      {!userId ? (
        <LoginPage setUserId={setUserId} />
      ) : (
        <TaskPage userId={userId} />
      )}
    </div>
  );
}

export default App;
