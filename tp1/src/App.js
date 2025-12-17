import "bootstrap/dist/css/bootstrap.css";
import { useEffect, useState } from "react";
import CustomerComponent from "./components/CustomerComponent";
import CustomerService from "./services/CustomerService";

function App() {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const result = await CustomerService.get("/all");
    setCustomers(result.data);
  }

  return (
    <div>
      <h1 className="text-center">List Of customers</h1>
      <CustomerComponent load={load} customers={customers} />
    </div>
  );
}

export default App;
