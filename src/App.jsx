import { BrowserRouter, Route, Routes } from "react-router-dom"; // ~250.5k (gzipped: ~78.8k)
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";



function App() {
  return (
    <> 
      <BrowserRouter>
        <Routes> 
          <Route index element ={<Home /> } />
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;