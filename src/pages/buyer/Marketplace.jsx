import React, { useState } from "react";
import { useLanguage } from "../../contexts/LanguageContext";
import { Modal } from "../../components/ui/Modal";
import { Input } from "../../components/ui/Input";

export default function Marketplace() {
  const { t } = useLanguage();
  const [filterOpen, setFilterOpen] = useState(false);
  const [offerModalOpen, setOfferModalOpen] = useState(false);
  const [selectedListing, setSelectedListing] = useState(null);

  const listings = [
    {
      id: "1",
      crop: "Organic Tomatoes",
      farmer: "Green Valley Farms",
      quantity: 150,
      unit: "kg",
      price: 45,
      image:
        "https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg?auto=compress&cs=tinysrgb&w=400",
      location: "Karnataka",
      distance: 12,
      freshness: 7,
      rating: 4.8,
      organic: true,
      verified: true,
      certifications: ["Organic", "Quality Assured"],
    },
    {
      id: "2",
      crop: "Fresh Carrots",
      farmer: "Sunrise Agriculture",
      quantity: 200,
      unit: "kg",
      price: 30,
      image:
        "https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg?auto=compress&cs=tinysrgb&w=400",
      location: "Maharashtra",
      distance: 25,
      freshness: 10,
      rating: 4.9,
      organic: false,
      verified: true,
      certifications: ["Quality Assured"],
    },
  ];

  const handleMakeOffer = (listing) => {
    setSelectedListing(listing);
    setOfferModalOpen(true);
  };

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="fw-bold fs-3 mb-1">
            {t("marketplace.title") || "Marketplace"}
          </h1>
          <p className="text-muted">
            Discover fresh produce directly from farmers
          </p>
        </div>
        <button
          className="btn btn-outline-success d-flex align-items-center gap-2"
          onClick={() => setFilterOpen(!filterOpen)}
        >
          <i className="bi bi-funnel"></i>
          {t("marketplace.filters") || "Filters"}
        </button>
      </div>

      {filterOpen && (
        <div className="card p-3 mb-4 shadow-sm">
          <div className="row g-3">
            <div className="col-md-3">
              <input
                type="text"
                className="form-control"
                placeholder="Search crops..."
              />
            </div>
            <div className="col-md-3">
              <select className="form-select">
                <option>All Categories</option>
                <option>Vegetables</option>
                <option>Fruits</option>
                <option>Grains</option>
                <option>Pulses</option>
              </select>
            </div>
            <div className="col-md-3">
              <select className="form-select">
                <option>Distance: All</option>
                <option>Within 25 km</option>
                <option>Within 50 km</option>
                <option>Within 100 km</option>
              </select>
            </div>
            <div className="col-md-3 d-flex align-items-center">
              <input type="checkbox" className="form-check-input me-2" />
              <label className="form-check-label">
                {t("marketplace.organic") || "Organic Only"}
              </label>
            </div>
          </div>
        </div>
      )}

      <div className="row g-4">
        {listings.map((listing) => (
          <div className="col-md-6 col-lg-4" key={listing.id}>
            <div className="card h-100 shadow-sm border-0">
              <div className="position-relative">
                <img
                  src={listing.image}
                  className="card-img-top"
                  alt={listing.crop}
                  style={{ height: "200px", objectFit: "cover" }}
                />
                <button
                  className="btn btn-light position-absolute top-0 end-0 m-2 rounded-circle shadow-sm"
                  style={{ width: "40px", height: "40px" }}
                >
                  <i className="bi bi-heart"></i>
                </button>
              </div>

              <div className="card-body">
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <div>
                    <h5 className="fw-bold mb-0">{listing.crop}</h5>
                    <small className="text-muted">{listing.farmer}</small>
                  </div>
                  <div className="text-warning fw-semibold">
                    ★ {listing.rating}
                  </div>
                </div>

                <div className="mb-3 text-muted small">
                  <div>
                    <i className="bi bi-geo-alt me-1"></i>
                    {listing.location} • {listing.distance} km away
                  </div>
                  <div>
                    <i className="bi bi-calendar me-1"></i>
                    Fresh for {listing.freshness} days
                  </div>
                </div>

                <div className="d-flex flex-wrap gap-1 mb-3">
                  {listing.certifications.map((cert) => (
                    <span
                      key={cert}
                      className="badge bg-light text-success border border-success"
                    >
                      {cert}
                    </span>
                  ))}
                </div>

                <div className="d-flex justify-content-between align-items-center pt-2 border-top">
                  <div>
                    <h5 className="text-success fw-bold mb-0">
                      ₹{listing.price}
                    </h5>
                    <small className="text-muted">per {listing.unit}</small>
                  </div>
                  <button
                    className="btn btn-success btn-sm"
                    onClick={() => handleMakeOffer(listing)}
                  >
                    {t("offer.make") || "Make Offer"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Offer Modal */}
      {offerModalOpen && selectedListing && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">{t("offer.make") || "Make Offer"}</h5>
                <button
                  className="btn-close"
                  onClick={() => setOfferModalOpen(false)}
                ></button>
              </div>
              <div className="modal-body">
                <div className="d-flex gap-3 align-items-center mb-3">
                  <img
                    src={selectedListing.image}
                    alt={selectedListing.crop}
                    className="rounded"
                    style={{ width: "80px", height: "80px", objectFit: "cover" }}
                  />
                  <div>
                    <h6 className="mb-0">{selectedListing.crop}</h6>
                    <small className="text-muted">
                      {selectedListing.farmer}
                    </small>
                    <div className="fw-bold text-success">
                      ₹{selectedListing.price}/{selectedListing.unit}
                    </div>
                  </div>
                </div>

                <div className="row g-3 mb-3">
                  <div className="col-md-6">
                    <label className="form-label">Quantity</label>
                    <input
                      type="number"
                      className="form-control"
                      placeholder={`Max: ${selectedListing.quantity}`}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Price (per {selectedListing.unit})</label>
                    <input
                      type="number"
                      className="form-control"
                      defaultValue={selectedListing.price}
                    />
                  </div>
                </div>

                <label className="form-label">Delivery Method</label>
                <div className="d-flex gap-3 mb-3">
                  {["pickup", "delivery"].map((type) => (
                    <div key={type} className="form-check">
                      <input
                        className="form-check-input"
                        type="radio"
                        name="delivery"
                        value={type}
                        defaultChecked={type === "pickup"}
                      />
                      <label className="form-check-label text-capitalize">
                        {type}
                      </label>
                    </div>
                  ))}
                </div>

                <div className="mb-3">
                  <label className="form-label">Proposed Date</label>
                  <input type="date" className="form-control" />
                </div>

                <div className="mb-3">
                  <textarea
                    className="form-control"
                    rows="3"
                    placeholder="Message to farmer (optional)"
                  ></textarea>
                </div>

                <div className="p-3 bg-light border rounded mb-3">
                  <small className="text-muted">Estimated Total</small>
                  <h4 className="text-success fw-bold mb-0">
                    ₹{selectedListing.price * 100}
                  </h4>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-outline-secondary"
                  onClick={() => setOfferModalOpen(false)}
                >
                  Cancel
                </button>
                <button
                  className="btn btn-success"
                  onClick={() => setOfferModalOpen(false)}
                >
                  Submit Offer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
