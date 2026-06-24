import { HashRouter, Routes, Route } from "react-router-dom";

import ViewerPage from "../../features/viewer/pages/ViewerPage";
import AdminPage from "../../features/admin/pages/AdminPage";

const AppRouter = () => {
  return (
    <HashRouter>
      <Routes>
        <Route
          path="/"
          element={<ViewerPage />}
        />

        <Route
          path="/admin"
          element={<AdminPage />}
        />
      </Routes>
    </HashRouter>
  );
};

export default AppRouter;