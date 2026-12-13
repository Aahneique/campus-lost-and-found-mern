import { BrowserRouter, Routes, Route } from "react-router";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import PostItemPage from "./pages/PostItemPage";
import ItemDetailsPage from "./pages/ItemDetailsPage";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/post" element={<PostItemPage />} />
          <Route path="/items/:id" element={<ItemDetailsPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
