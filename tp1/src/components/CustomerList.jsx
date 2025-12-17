import React from "react";

const CustomerList = ({ customers, editCustomer, deleteCustomer }) => {
  return (
    <table className="table table-hover mt-3" align="center">
      <thead className="thead-light">
        <tr>
          <th>Nº</th>
          <th>Firstname</th>
          <th>Lastname</th>
          <th>Identity Ref</th>
          <th>Username</th>
          <th>Option</th>
        </tr>
      </thead>
      {customers.map((customer) => (
        <tbody key={customer.id}>
          <tr>
            <td>{customer.id}</td>
            <td>{customer.firstname}</td>
            <td>{customer.lastname}</td>
            <td>{customer.identityRef}</td>
            <td>{customer.username}</td>
            <td>
              <button
                className="btn btn-warning"
                onClick={() => editCustomer(customer)}
              >
                Edit
              </button>
              <button
                className="btn btn-danger mx-2"
                onClick={() => deleteCustomer(customer.identityRef)}
              >
                Delete
              </button>
            </td>
          </tr>
        </tbody>
      ))}
    </table>
  );
};

export default CustomerList;
