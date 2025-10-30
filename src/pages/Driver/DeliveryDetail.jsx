import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { MapPin, Phone, CheckCircle } from 'lucide-react';

export default function DeliveryDetail() {
  const { id } = useParams();
  const [showPODModal, setShowPODModal] = useState(false);

  const order = {
    id: '1',
    order_number: 'ORD12345678',
    status: 'assigned',
    listing: { crop_name: 'Organic Tomatoes', unit: 'kg' },
    quantity: 150,
    farmer: { full_name: 'Farmer Joe', phone: '9876543210' },
    buyer: { full_name: 'Buyer Inc.', phone: '9123456780' },
    pickup_location: { address: 'Farm 42, Village Khera, Punjab - 140301' },
    delivery_location: { address: 'Buyer Warehouse, Sector 10, City' },
  };

  if (!order) {
    return <div className="text-center text-muted py-5">Order not found</div>;
  }

  return (
    <div className="container py-5">
      <h1 className="fw-bold mb-3">Delivery Detail</h1>
      <p className="text-muted mb-4">Order #{order.order_number}</p>

      <div className="card shadow-sm p-4 mb-4">
        <h5 className="fw-semibold mb-3">{order.listing.crop_name}</h5>
        <div className="mb-2">
          <MapPin size={16} className="me-2 text-success" />
          {order.pickup_location.address}
        </div>
        <div className="mb-2">
          <MapPin size={16} className="me-2 text-danger" />
          {order.delivery_location.address}
        </div>
        <div className="d-flex justify-content-between align-items-center mt-3">
          <span className="badge bg-primary text-light text-capitalize">
            {order.status}
          </span>
          <button className="btn btn-success" onClick={() => setShowPODModal(true)}>
            Mark as Delivered
          </button>
        </div>
      </div>

      {showPODModal && (
        <div className="modal fade show d-block" style={{ background: "rgba(0,0,0,0.4)" }}>
          <div className="modal-dialog">
            <div className="modal-content p-3">
              <div className="modal-header">
                <h5 className="modal-title">Upload Proof of Delivery</h5>
                <button className="btn-close" onClick={() => setShowPODModal(false)}></button>
              </div>
              <div className="modal-body">
                <input type="file" className="form-control mb-3" />
                <button className="btn btn-primary w-100" onClick={() => setShowPODModal(false)}>
                  Upload
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
