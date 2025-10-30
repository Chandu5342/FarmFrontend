import React, { useState } from "react";
import { Card } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { Modal } from "../../components/ui/Modal";
import { Check, X, MessageSquare, User } from "lucide-react";

export default function Offers() {
  const [listings] = useState([
    { id: 1, crop: "Organic Tomatoes", price: 45, delivery: "Pickup", yourPrice: 45 },
    { id: 2, crop: "Potatoes", price: 20, delivery: "Delivery", yourPrice: 20 },
  ]);

  const [offers, setOffers] = useState([
    {
      id: 201,
      buyerId: "B001",
      buyerName: "Green Grocers Ltd",
      listingId: 1,
      crop: "Organic Tomatoes",
      qty: 300,
      priceOffered: 42,
      message: "Looking for regular supply. Can we negotiate on bulk orders?",
      status: "pending",
      delivery: "Pickup",
      proposedDate: "2025-10-30",
      received: "2025-10-26T14:45:00",
    },
    {
      id: 202,
      buyerId: "B002",
      buyerName: "Fresh Foods Co",
      listingId: 2,
      crop: "Potatoes",
      qty: 500,
      priceOffered: 20,
      message: "Accept your listed price. Ready to order.",
      status: "pending",
      delivery: "Delivery",
      proposedDate: "2025-10-31",
      received: "2025-10-28T14:15:00",
    },
  ]);

  const [orders, setOrders] = useState([]);
  const [showCounter, setShowCounter] = useState(false);
  const [selectedOffer, setSelectedOffer] = useState(null);
  const [counterPrice, setCounterPrice] = useState("");

  const handleAccept = (offer) => {
    const newOrder = {
      id: Date.now(),
      listingId: offer.listingId,
      farmerId: "farmer1",
      buyerId: offer.buyerId,
      buyerName: offer.buyerName,
      crop: offer.crop,
      qty: offer.qty,
      price: offer.priceOffered,
      total: offer.qty * offer.priceOffered,
      status: "Awaiting Driver",
      createdAt: new Date().toISOString(),
    };
    setOrders([...orders, newOrder]);
    setOffers(offers.map((o) => (o.id === offer.id ? { ...o, status: "accepted" } : o)));
  };

  const handleReject = (id) =>
    setOffers(offers.map((o) => (o.id === id ? { ...o, status: "rejected" } : o)));

  const handleCounter = (e) => {
    e.preventDefault();
    setOffers(
      offers.map((o) =>
        o.id === selectedOffer.id
          ? { ...o, status: "countered", counterPrice: Number(counterPrice) }
          : o
      )
    );
    setShowCounter(false);
    setSelectedOffer(null);
    setCounterPrice("");
  };

  const getStatusColor = (status) => {
    if (status === "pending") return "warning";
    if (status === "accepted") return "success";
    if (status === "rejected") return "danger";
    if (status === "countered") return "primary";
    return "secondary";
  };

  const getListing = (listingId) => listings.find((l) => l.id === listingId);

  return (
    <div className="container py-4">
      <h2 className="fw-bold text-success mb-4">Pending Offers</h2>

      <div className="row g-3">
        {offers.map((offer) => {
          const listing = getListing(offer.listingId);
          const totalValue = offer.qty * offer.priceOffered;
          return (
            <div className="col-12 col-sm-6 col-md-4" key={offer.id}>
              <Card
                className="p-3 shadow-sm border rounded-3 small"
                style={{ minWidth: 0, maxWidth: 340 }}
              >
                <div className="d-flex align-items-center mb-2">
                  <User size={22} className="me-2 text-warning" />
                  <span className="fw-bold">{offer.buyerName}</span>
                  <span
                    className={`badge bg-${getStatusColor(
                      offer.status
                    )} ms-auto text-capitalize`}
                  >
                    {offer.status}
                  </span>
                </div>

                <div className="text-muted mb-1">{listing.crop}</div>

                <div className="my-2">
                  <span className="me-2">
                    <strong>{offer.qty} kg</strong>
                  </span>
                  <span className="me-2">
                    <span className="text-muted">Listed:</span> ₹{listing.yourPrice}/kg
                  </span>
                  <span>
                    <span
                      className={
                        offer.priceOffered < listing.yourPrice
                          ? "text-danger"
                          : "text-success"
                      }
                    >
                      {offer.priceOffered < listing.yourPrice ? "↓" : "↑"}₹
                      {offer.priceOffered}/kg
                    </span>
                  </span>
                </div>

                <div className="mb-1">
                  <span className="text-muted">Total: </span>
                  <strong>₹{totalValue.toLocaleString()}</strong>
                </div>

                <div>
                  <span className="text-muted me-2">Delivery:</span>
                  <span className="fw-semibold">{offer.delivery}</span>
                </div>

                <div>
                  <span className="text-muted me-2">Date:</span>
                  {offer.proposedDate}
                </div>

                <div className="small bg-light text-dark rounded p-2 mt-2">
                  <strong>Message:</strong> {offer.message}
                </div>

                <div className="d-flex gap-1 mt-2">
                  <Button
                    variant="success"
                    size="sm"
                    onClick={() => handleAccept(offer)}
                    disabled={offer.status !== "pending"}
                  >
                    <Check size={16} /> Accept
                  </Button>

                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => {
                      setSelectedOffer(offer);
                      setShowCounter(true);
                    }}
                    disabled={offer.status !== "pending"}
                  >
                    <MessageSquare size={16} /> Counter
                  </Button>

                  <Button
                    variant="outline-danger"
                    size="sm"
                    onClick={() => handleReject(offer.id)}
                    disabled={offer.status !== "pending"}
                  >
                    <X size={16} /> Reject
                  </Button>
                </div>

                <div className="mt-2 text-muted small">
                  Received: {new Date(offer.received).toLocaleString()}
                </div>
              </Card>
            </div>
          );
        })}
      </div>

      {/* ✅ Fixed Modal prop name (isOpen instead of show) */}
      <Modal
        isOpen={showCounter}
        onClose={() => setShowCounter(false)}
        title="Send Counter Offer"
      >
        {selectedOffer && (
          <form onSubmit={handleCounter}>
            <div className="bg-light rounded-3 p-3 mb-3">
              <div className="fw-semibold fs-5 mb-1">{selectedOffer.crop}</div>
              <div className="small mb-1">
                <b>Buyer:</b> {selectedOffer.buyerName}
              </div>
              <div className="small mb-2">
                <b>Original Offer:</b> ₹{selectedOffer.priceOffered}/kg for{" "}
                {selectedOffer.qty} kg
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label">Counter Price (₹ per kg) *</label>
              <input
                type="number"
                className="form-control"
                value={counterPrice}
                onChange={(e) => setCounterPrice(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Quantity (kg) *</label>
              <input
                type="number"
                className="form-control"
                value={selectedOffer.qty}
                readOnly
              />
            </div>

            <div className="alert alert-info mb-3 fw-semibold">
              Total Counter Value: ₹
              {isNaN(counterPrice)
                ? "0"
                : (Number(counterPrice) * selectedOffer.qty).toLocaleString()}
            </div>

            <div className="d-flex justify-content-end gap-2">
              <Button
                variant="outline-secondary"
                onClick={() => setShowCounter(false)}
              >
                Cancel
              </Button>
              <Button variant="primary" type="submit">
                Send Counter Offer
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
