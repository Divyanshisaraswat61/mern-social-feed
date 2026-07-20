import EditPost from "./pages/EditPost";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import CreatePost from "./pages/CreatePost";
import Feed from "./pages/Feed";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route path="/login" element={<Login />} />

        <Route path="/signup" element={<Signup />} />

        <Route path="/create-post" element={<CreatePost />} />

        <Route path="/feed" element={<Feed />} />
        <Route
          path="/edit-post/:id"
          element={<EditPost />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;