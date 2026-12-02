
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import Index from "./components/index";

function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<Index />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default Router;
