import React, { useState } from "react";
import CustomerService from "../services/CustomerService";
import CustomerList from "./CustomerList";

const CustomerComponent = ({ load, customers }) => {
  const [id, setId] = useState("");
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [identityRef, setIdentityRef] = useState("");
  const [username, setUsername] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  async function save(event) {
    event.preventDefault();
    try {
      if (id) {
        // Update existing customer
        await CustomerService.put(`/update/${identityRef}`, {
          id: id,
          firstname: firstname,
          lastname: lastname,
          identityRef: identityRef,
          username: username,
        });
        setMessage("Customer updated successfully!");
        setIsError(false);
      } else {
        // Create new customer
        await CustomerService.post("/create", {
          firstname: firstname,
          lastname: lastname,
          identityRef: identityRef,
          username: username,
        });
        setMessage("Customer added successfully!");
        setIsError(false);
      }
      // Reset form
      setId("");
      setFirstname("");
      setLastname("");
      setIdentityRef("");
      setUsername("");
      // Reload the list
      load();
      // Clear message after 3 seconds
      setTimeout(() => {
        setMessage("");
      }, 3000);
    } catch (error) {
      setMessage("Error: " + (error.response?.data || error.message));
      setIsError(true);
    }
  }

  function editCustomer(customer) {
    setId(customer.id);
    setFirstname(customer.firstname);
    setLastname(customer.lastname);
    setIdentityRef(customer.identityRef);
    setUsername(customer.username);
  }

  async function deleteCustomer(identityRef) {
    try {
      await CustomerService.delete(`/delete/${identityRef}`);
      setMessage("Customer deleted successfully!");
      setIsError(false);
      // Reload the list
      load();
      // Clear message after 3 seconds
      setTimeout(() => {
        setMessage("");
      }, 3000);
    } catch (error) {
      setMessage("Error: " + (error.response?.data || error.message));
      setIsError(true);
    }
  }

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-md-6 offset-md-3">
          <div className="card">
            <div className="card-header bg-primary text-white">
              <h4>{id ? "Edit Customer" : "Add Customer"}</h4>
            </div>
            <div className="card-body">
              {message && (
                <div
                  className={`alert ${
                    isError ? "alert-danger" : "alert-success"
                  } alert-dismissible fade show`}
                  role="alert"
                >
                  {message}
                  <button
                    type="button"
                    className="btn-close"
                    onClick={() => setMessage("")}
                    aria-label="Close"
                  ></button>
                </div>
              )}
              <form onSubmit={save}>
                <div className="mb-3">
                  <label htmlFor="firstname" className="form-label">
                    Firstname
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="firstname"
                    value={firstname}
                    onChange={(e) => setFirstname(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="lastname" className="form-label">
                    Lastname
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="lastname"
                    value={lastname}
                    onChange={(e) => setLastname(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="identityRef" className="form-label">
                    Identity Ref
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="identityRef"
                    value={identityRef}
                    onChange={(e) => setIdentityRef(e.target.value)}
                    required
                    disabled={id ? true : false}
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="username" className="form-label">
                    Username
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                  />
                </div>
                <button type="submit" className="btn btn-success w-100">
                  Save
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
      <div className="row mt-4">
        <div className="col-md-10 offset-md-1">
          <CustomerList
            customers={customers}
            editCustomer={editCustomer}
            deleteCustomer={deleteCustomer}
          />
        </div>
      </div>
    </div>
  );
};

export default CustomerComponent;
