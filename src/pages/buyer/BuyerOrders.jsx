import React from "react";
import { MapPin } from "lucide-react";

export default function BuyerOrders() {
  // Dummy order data (single record as in the screenshot)
  const order = {
    id: 1,
    crop: "Fresh Strawberries",
    orderNumber: "#ORD-2025-1028-A1B2C3",
    qty: 50,
    amount: 275,
    farmer: "John Farmer",
    payment: "Paid",
    paymentClass: "text-success",
    driver: "Mike Driver",
    status: "assigned",
    statusClass: "bg-warning text-dark",
    pickup: "123 Farm Road, Rural County",
    delivery: "456 Market Street, City Center",
    timeline: [
      { label: "Pending", date: "10/23/2025, 3:30:00 PM", desc: "Order placed" },
      { label: "Paid", date: "10/23/2025, 3:35:00 PM", desc: "Payment confirmed" },
      { label: "Assigned", date: "10/24/2025, 2:30:00 PM", desc: "Driver assigned" }
    ]
  };

  return (
    <div className="container py-5">
      <div className="bg-white rounded-4 shadow-sm border p-4 px-md-5 mx-auto" style={{ maxWidth: 900 }}>
        <div className="d-flex align-items-center justify-content-between mb-3">
          <div>
            <h3 className="fw-bold mb-1">{order.crop}</h3>
            <div className="text-muted small mb-1">{order.orderNumber}</div>
          </div>
          <span className="badge bg-warning text-dark fs-6 fw-normal px-3 py-2" style={{ height: "fit-content" }}>
            {order.status}
          </span>
        </div>
        <div className="row align-items-center mb-3">
          <div className="col-md-3 mb-2">
            <div className="text-muted small">Quantity</div>
            <div className="fw-bold fs-5">{order.qty} kg</div>
          </div>
          <div className="col-md-3 mb-2">
            <div className="text-muted small">Total Amount</div>
            <div className="fw-bold fs-5">${order.amount.toLocaleString()}</div>
          </div>
          <div className="col-md-3 mb-2">
            <div className="text-muted small">Farmer</div>
            <div className="fw-bold fs-6">{order.farmer}</div>
          </div>
          <div className="col-md-3 mb-2">
            <div className="text-muted small">Payment</div>
            <span className="fw-bold fs-6 text-success">{order.payment}</span>
          </div>
        </div>
        <div className="bg-primary bg-opacity-10 rounded-3 px-3 py-2 mb-4 d-flex flex-column flex-md-row align-items-md-center">
          <span className="fw-bold text-primary d-flex align-items-center me-3 mb-2 mb-md-0">
            <svg style={{marginRight: 6}} width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" rx="3"/><path d="M8 10v4M16 10v4M12 4v16"/></svg>
            Driver Assigned
          </span>
          <span className="text-dark ms-md-3">{order.driver}</span>
        </div>
        <div className="row mb-4">
          <div className="col-md-6 mb-2">
            <div className="d-flex align-items-center small fw-semibold mb-1">
              <MapPin size={16} className="me-2" /> Pickup
            </div>
            <div className="text-muted">{order.pickup}</div>
          </div>
          <div className="col-md-6 mb-2">
            <div className="d-flex align-items-center small fw-semibold mb-1">
              <MapPin size={16} className="me-2" /> Delivery
            </div>
            <div className="text-muted">{order.delivery}</div>
          </div>
        </div>
        <hr />
        <div className="mb-4">
          <div className="fw-semibold mb-2">Order Timeline</div>
          <ul className="list-unstyled">
            {order.timeline.map((event, i) => (
              <li key={i} className="mb-3 ps-3 position-relative" style={{borderLeft: "2px solid #0d6efd"}}>
                <span className="position-absolute translate-middle bg-white border border-primary rounded-circle"
                  style={{ left: -9, top: 4, width: 12, height: 12, zIndex: 1 }}></span>
                <div className="fw-bold text-primary">{event.label}</div>
                <div className="text-muted small">{event.date}</div>
                <div className="text-secondary small">{event.desc}</div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
