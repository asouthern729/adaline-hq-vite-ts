import { BrowserRouter as Router, Route, Routes } from "react-router"
import { AppProvider } from "./context/context"

import DashboardPage from "@/pages/Dashboard/index.tsx"

function App() {

  return (
    <AppProvider>
      <Router basename="/adaline-hq/">
        <Routes>
          <Route path="/" element={<DashboardPage />} />
        </Routes>
      </Router>
    </AppProvider>
  )
}

export default App
