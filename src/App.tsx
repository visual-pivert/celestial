import { Header } from "./components/headers/header"
import { Button } from "./components/buttons/button"
import { Table } from "./components/tables/table"

function App() {
  return (<div className="bg-[#1c1c1c] h-screen text-white">
          <div className="">
    <header className="pt-3 px-3">
      <Header></Header>
    </header>
    <div className="mt-4 px-3">
    { /* <Button variant="outline">new line</Button> */ }
      <Button variant="primary">new line</Button>
    </div>
    </div>
    <div className=""><Table content={{Reference: ["P00024", "P00023"], Vendor: ["Azure Interior", "Ready Mat"]}} /></div>
  </div>)
}

export default App
