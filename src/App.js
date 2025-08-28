import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import UserList from "./Components/UserList";
import CreateUser from "./Components/CreateUser";
import EditUser from "./Components/EditUser";
import ViewUser from "./Components/ViewUser";

function App() {
  return (
    <Router>
      <div className="container mt-4">
        <h2 className="text-center">User List CRUD (Fake API)</h2>
        <Routes>
          <Route path="/" element={<UserList />} />
          <Route path="/create" element={<CreateUser />} />
          <Route path="/edit/:id" element={<EditUser />} />
          <Route path="/view/:id" element={<ViewUser />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
