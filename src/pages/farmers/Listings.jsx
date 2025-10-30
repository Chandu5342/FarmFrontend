import React, { useState } from "react";
import { Plus, Edit, Heart, Archive, MapPin, Calendar, Package } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";
import AddListingModal from "../../components/farmer/AddListingModal";

export default function Listings() {
  const { t } = useLanguage();
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState("grid");

  const listings = [
    {
      id: "1",
      crop: "Organic Tomatoes",
      quantity: 150,
      unit: "kg",
      price: 45,
      image:
        "https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg?auto=compress&cs=tinysrgb&w=400",
      location: "Farm District A",
      freshness: 7,
      organic: true,
      verified: true,
      status: "active",
    },
    {
      id: "2",
      crop: "Fresh Carrots",
      quantity: 200,
      unit: "kg",
      price: 30,
      image:
        "https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg?auto=compress&cs=tinysrgb&w=400",
      location: "Farm District B",
      freshness: 10,
      organic: false,
      verified: true,
      status: "active",
    },
    {
      id: "3",
      crop: "Potatoes",
      quantity: 500,
      unit: "kg",
      price: 25,
      image:
        "https://images.pexels.com/photos/144248/potatoes-vegetables-erdfrucht-bio-144248.jpeg?auto=compress&cs=tinysrgb&w=400",
      location: "Farm District A",
      freshness: 14,
      organic: true,
      verified: true,
      status: "active",
    },
    {
      id: "4",
      crop: "Green Beans",
      quantity: 80,
      unit: "kg",
      price: 0,
      image:
        "https://images.pexels.com/photos/175740/pexels-photo-175740.jpeg?auto=compress&cs=tinysrgb&w=400",
      location: "Farm District C",
      freshness: 3,
      organic: true,
      verified: true,
      status: "donation",
    },
  ];

  return (
    <div className="container py-5">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold text-dark mb-2">{t("nav.listings")}</h2>
          <p className="text-muted mb-0">Manage your crop inventory and donations</p>
        </div>
        <button
          className="btn btn-success d-flex align-items-center"
          onClick={() => setAddModalOpen(true)}
        >
          <Plus size={18} className="me-2" /> {t("listing.add")}
        </button>
      </div>

      {/* View Toggle & Filter */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <button
            className={`btn me-2 ${
              viewMode === "grid" ? "btn-primary" : "btn-outline-primary"
            }`}
            onClick={() => setViewMode("grid")}
          >
            Grid
          </button>
          <button
            className={`btn ${
              viewMode === "list" ? "btn-primary" : "btn-outline-primary"
            }`}
            onClick={() => setViewMode("list")}
          >
            List
          </button>
        </div>
        <select className="form-select w-auto">
          <option>All Status</option>
          <option>Active</option>
          <option>Donation</option>
          <option>Archived</option>
        </select>
      </div>

      {/* Listings */}
      <div
        className={
          viewMode === "grid"
            ? "row g-4"
            : "d-flex flex-column gap-3"
        }
      >
        {listings.map((listing) => (
          <div
            key={listing.id}
            className={viewMode === "grid" ? "col-12 col-md-6 col-lg-4" : ""}
          >
            <div className="card shadow-sm border-0 h-100">
              <div className={viewMode === "grid" ? "" : "d-flex"}>
                {/* Image */}
                <div
                  className={
                    viewMode === "grid"
                      ? "position-relative"
                      : "position-relative flex-shrink-0"
                  }
                  style={{
                    height: viewMode === "grid" ? "200px" : "180px",
                    width: viewMode === "grid" ? "100%" : "220px",
                  }}
                >
                  <img
                    src={listing.image}
                    alt={listing.crop}
                    className="img-fluid w-100 h-100 rounded-top object-fit-cover"
                  />
                  <div className="position-absolute top-0 end-0 p-2 d-flex gap-2">
                    {listing.organic && (
                      <span className="badge bg-success small">{t("listing.organic")}</span>
                    )}
                    {listing.verified && (
                      <span className="badge bg-info small text-dark">{t("listing.verified")}</span>
                    )}
                    {listing.status === "donation" && (
                      <span className="badge bg-warning text-dark small">Donation</span>
                    )}
                  </div>
                </div>

                {/* Details */}
                <div className="card-body">
                  <h5 className="fw-bold text-dark">{listing.crop}</h5>

                  <div className="text-muted small mb-3">
                    <div className="d-flex align-items-center mb-1">
                      <Package size={16} className="me-2" />
                      {listing.quantity} {listing.unit}{" "}
                      {listing.price > 0 && `• ₹${listing.price}/${listing.unit}`}
                    </div>
                    <div className="d-flex align-items-center mb-1">
                      <MapPin size={16} className="me-2" /> {listing.location}
                    </div>
                    <div className="d-flex align-items-center">
                      <Calendar size={16} className="me-2" />
                      {t("listing.freshness")}: {listing.freshness} {t("listing.days")}
                    </div>
                  </div>

                  {/* Buttons */}
                  <div className="d-flex gap-2">
                    <button className="btn btn-outline-secondary btn-sm flex-fill d-flex align-items-center justify-content-center">
                      <Edit size={14} className="me-1" />
                      {t("common.edit")}
                    </button>

                    {listing.status !== "donation" && (
                      <button className="btn btn-outline-danger btn-sm flex-fill d-flex align-items-center justify-content-center">
                        <Heart size={14} className="me-1" /> Donate
                      </button>
                    )}

                    <button className="btn btn-light btn-sm">
                      <Archive size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Listing Modal */}
      {addModalOpen && (
        <AddListingModal isOpen={addModalOpen} onClose={() => setAddModalOpen(false)} />
      )}
    </div>
  );
}
