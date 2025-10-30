import React, { useState } from "react";
import { Card } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { Modal } from "../../components/ui/Modal";
import { Truck } from "lucide-react";

// Dummy data
const dummyOrders = [
  {
    id: 1,
    crop: "Organic Tomatoes",
    orderCode: "ORD001",
    buyerName: "Metro Supermarket",
    qty: 200,
    total: 9000,
    deliveryDate: "2025-10-30",
    status: "Awaiting Driver",
    pickup: { address: "Farm 42, Village Khera, Punjab - 140301" },
    delivery: { address: "Metro Supermarket, Sector 17, Chandigarh - 160017" },
    distance: "45 km",
    eta: "1.5 hours",
    createdAt: "2025-10-28T15:30:00",
    driverId: null
  },
  {
    id: 2,
    crop: "Wheat",
    orderCode: "ORD002",
    buyerName: "City Wholesale Market",
    qty: 1500,
    total: 34500,
    deliveryDate: "2025-11-01",
    status: "Awaiting Driver",
    pickup: { address: "Farm 42, Village Khera, Punjab - 140301" },
    delivery: { address: "Buyer warehouse address" },
    distance: "45 km",
    eta: "1.5 hours",
    createdAt: "2025-10-29T15:15:54",
    driverId: null
  }
];

const dummyDrivers = [
  {
    id: 1,
    name: "Suresh Singh",
    vehicle: "Mahindra Bolero Pickup (1.5 Ton) - PB-12-CD-5678",
    location: "Patiala, Punjab",
    contact: "+91 98765-43211",
    rating: 4.6,
    completed: 98,
  },
  {
    id: 2,
    name: "Amarjit Kaur",
    vehicle: "Ashok Leyland Dost (2 Ton) - HR-26-EF-9012",
    location: "Ambala, Haryana",
    contact: "+91 98765-43212",
    rating: 4.9,
    completed: 203,
  }
];

export default function Orders() {
  const [orders, setOrders] = useState(dummyOrders);
  const [showDriverModal, setShowDriverModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [selectedDriver, setSelectedDriver] = useState(null);

  // Assign driver, update status and link driver info
  const handleAssign = () => {
    setOrders(orders.map(order =>
      order.id === selectedOrder.id
        ? {
            ...order,
            status: "Driver Assigned",
            driverId: selectedDriver
          }
        : order
    ));
    setShowDriverModal(false);
    setSelectedOrder(null);
    setSelectedDriver(null);
  };

  const getAssignedDriverDetails = (driverId) =>
    dummyDrivers.find(d => d.id === driverId);

  return (
    <div className="container py-4">
      <h2 className="fw-bold text-success mb-4">All Orders</h2>
      <div className="row g-4">
        {orders.map(order => (
          <div key={order.id} className="col-md-6">
            <Card className="p-4 border-0 shadow-sm rounded-3 mb-2">
              <div className="d-flex align-items-center mb-2">
                <div className="bg-success bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: 40, height: 40 }}>
                  <Truck className="text-success" size={28} />
                </div>
                <div>
                  <h5 className="fw-bold mb-1">{order.crop}</h5>
                  <div className="text-muted small">Order #{order.orderCode}</div>
                </div>
                <span className={`ms-auto badge bg-${order.status === "Driver Assigned" ? "success" : "warning"} align-self-start`}>
                  {order.status}
                </span>
              </div>
              <div className="mb-2 small">
                <strong>Buyer:</strong> {order.buyerName}
              </div>
              <div className="mb-2 small"><strong>Quantity:</strong> {order.qty} kg</div>
              <div className="mb-2 small"><strong>Total Amount:</strong> ₹{order.total.toLocaleString()}</div>
              <div className="mb-2 small"><strong>Delivery Date:</strong> {order.deliveryDate}</div>
              <div className="bg-light rounded-3 p-3 mt-2 mb-3">
                <div className="mb-1 text-success"><strong>Pickup:</strong> {order.pickup.address}</div>
                <div className="mb-1 text-danger"><strong>Delivery:</strong> {order.delivery.address}</div>
                <div className="small text-muted">Distance: {order.distance} • ETA: {order.eta}</div>
              </div>

              {/* Conditional Button / Assigned Driver Info */}
              {order.status === "Awaiting Driver" ? (
                <Button
                  variant="success"
                  className="w-100 mt-2"
                  onClick={() => {
                    setSelectedOrder(order);
                    setShowDriverModal(true);
                  }}
                >
                  <Truck size={18}/> Assign Driver
                </Button>
              ) : (
                <div className="alert alert-success mt-2 w-100 fw-semibold d-flex align-items-center">
                  <Truck size={18} className="me-2"/>
                  Driver Assigned: <span className="ms-2">{getAssignedDriverDetails(order.driverId)?.name}</span>
                </div>
              )}

              <div className="small text-muted text-end mt-2">
                Created: {new Date(order.createdAt).toLocaleString()}
              </div>
            </Card>
          </div>
        ))}
      </div>

      {/* Driver Selection Modal */}
      <Modal
        isOpen={showDriverModal}
        onClose={() => {
          setShowDriverModal(false);
          setSelectedOrder(null);
          setSelectedDriver(null);
        }}
        title="Assign Driver"
        size="md"
      >
        <div>
          {dummyDrivers.map(driver => (
            <div
              key={driver.id}
              className={`border rounded-3 mb-3 p-3 d-flex align-items-start justify-content-between cursor-pointer
                ${selectedDriver === driver.id ? "border-success bg-success bg-opacity-10" : "border-light"}`}
              style={{ cursor: "pointer", transition: "border 0.1s" }}
              onClick={() => setSelectedDriver(driver.id)}
            >
              <div>
                <div className="fw-bold fs-5">{driver.name}
                  <span className="ms-2 badge bg-warning text-dark align-middle">
                    {driver.rating} <span style={{ fontSize: 14, verticalAlign: "middle" }}>⭐</span>
                  </span>
                </div>
                <div className="small mb-1">{driver.vehicle}</div>
                <div className="small mb-1"><span className="me-2 text-secondary">📍</span>{driver.location}</div>
                <div className="small mb-1"><span className="me-2 text-secondary">📞</span>{driver.contact}</div>
                <div className="text-muted small">{driver.completed} deliveries completed</div>
              </div>
              {selectedDriver === driver.id && (
                <span className="text-success fs-4 ms-2">&#10003;</span>
              )}
            </div>
          ))}
          <div className="d-flex justify-content-end gap-2 mt-4">
            <Button variant="secondary" onClick={() => setShowDriverModal(false)}>Cancel</Button>
            <Button
              variant="success"
              disabled={!selectedDriver}
              onClick={handleAssign}
            >
              Assign Driver
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
