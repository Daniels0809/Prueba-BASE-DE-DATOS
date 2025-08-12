const API_URL = "http://localhost:3000/invoices";
let editando = false;

document.addEventListener("DOMContentLoaded", () => {
  getInvoices();

  document.getElementById("invoicesForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const invoice_id = document.getElementById("invoice_id").value;
    const invoice = {
      id_transaction: document.getElementById("id_transaction").value,
      id_client: document.getElementById("id_client").value,
      billing_period: document.getElementById("billing_period").value,
      billed_amount: parseFloat(document.getElementById("billed_amount").value),
      amount_paid: parseFloat(document.getElementById("amount_paid").value),
    };

    if (!editando) {
      // Create
      fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(invoice),
      })
        .then(res => res.json())
        .then(() => {
          getInvoices();
          this.reset();
        })
        .catch(console.error);
    } else {
      // Update
      fetch(`${API_URL}/${invoice_id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(factura),
      })
        .then(res => res.json())
        .then(() => {
          getInvoices();
          this.reset();
          editando = false;
          this.querySelector("button[type='submit']").textContent = "Save";
        })
        .catch(console.error);
    }
  });
});

// Upload all invoices
function getInvoices() {
  fetch(API_URL)
    .then(res => res.json())
    .then(data => {
      const tbody = document.querySelector("#invoicesTable tbody");
      tbody.innerHTML = "";
      data.forEach(invoice => {
        const id = invoice.invoice_id
        tbody.innerHTML += `
          <tr>
            <td>${invoice.invoice_id}</td>
            <td>${invoice.id_transaction}</td>
            <td>${invoice.id_client}</td>
            <td>${invoice.billing_period}</td>
            <td>${invoice.billed_amount}</td>
            <td>${invoice.amount_paid}</td>
            <td>
              <button onclick="editInvoice(${id})">Edit</button>
              <button onclick="deleteInvoice(${id})">Delete</button>
            </td>
          </tr>
        `;
      });
    })
    .catch(console.error);
}

// Edit invoice (upload data to the form)
function editInvoice(id) {
  fetch(`${API_URL}/${id}`)
    .then(res => res.json())
    .then(invoice => {
      document.getElementById("invoice_id").value = invoice.invoice_id;
      document.getElementById("id_transaction").value = invoice.id_transaction;
      document.getElementById("id_client").value = invoice.id_client;
      document.getElementById("billing_period").value = invoice.billing_period;
      document.getElementById("billed_amount").value = invoice.billed_amount;
      document.getElementById("amount_paid").value = invoice.amount_paid;

      editando = true;
      document.querySelector("#invoicesForm button[type='submit']").textContent = "UPDATE";
    })
    .catch(console.error);
}

// Eliminar factura
 function deleteInvoice(id) {
  if (confirm("Are you sure you want to delete this invoice?")) {
    fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    })
      .then(res => res.json())
      .then(() => getInvoices())
      .catch(console.error);
  }
}