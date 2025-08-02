import React from "react";
import AppRoutes from "./Routes/approutes"; // ✅ Load Routing

const App = () => {
  return (
    <div>
      <AppRoutes />
      <div id="ecommerce-root"></div> {/* ✅ All pages will be loaded here */}
    </div>
  );
};

export default App;
