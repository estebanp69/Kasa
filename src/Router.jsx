import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import Index from "./pages/Home";
import About from "./pages/About";
import Error from "./pages/Error";
import Details from "./pages/Details";
import ScrollToTop from "./components/ScrollToTop";

function Router() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<Index />} />
          <Route path="logement/:id" element={<Details />} />
          <Route path="about" element={<About />} />
          <Route path="error" element={<Error />} />
          <Route path="*" element={<Error />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default Router;