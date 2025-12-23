import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "../home/Home";
import Header from "../../components/header/Header";
import ScrollToHash from "../../utils/scroll-to-hash";
import AuthModal from "../../components/auth-modal/AuthModal";
import { useAuthStore } from "../../stores/auth-modal.store";
import RoomPage from "../room/RoomPage";
import ProfilePage from "../profile/ProfilePage";
import NotFound from "../not-found/NotFound";
import { getUserProfil } from "../../api-repository/user";
import { useCallback, useEffect } from "react";

function App() {
  const isModalOpen = useAuthStore((state) => state.isModalOpen);
  const user = useAuthStore((state) => state.user);
  const setUser = useAuthStore((state) => state.setUser);

  const fetchData = useCallback(async () => {
    if (!user) {
      const { data: user } = await getUserProfil();
      setUser(user);
    }
  }, [setUser, user]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <BrowserRouter>
      {isModalOpen && <AuthModal />}
      <ScrollToHash />
      <Header />
      <Routes>
        <Route path="*" element={<NotFound />} />
        <Route path="/" element={<Home />} />
        <Route path="/rooms/:id" element={<RoomPage />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
