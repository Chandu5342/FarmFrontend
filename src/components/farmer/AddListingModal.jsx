import { useState } from 'react';
import { Upload, MapPin, Save, Send } from 'lucide-react';
import { Modal, Button, Form } from 'react-bootstrap';

export default function AddListingModal({ isOpen, onClose }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    crop: '',
    category: '',
    quantity: '',
    unit: 'kg',
    price: '',
    isDonation: false,
    photos: [],
    location: '',
    logistics: [],
    notes: '',
  });

  const cropCategories = ['Vegetables', 'Fruits', 'Grains', 'Pulses', 'Spices'];
  const units = ['kg', 'quintal', 'ton', 'pieces', 'dozen'];
  const logisticsOptions = ['Self Pickup', 'Local Delivery', 'Regional Transport'];

  const handleNext = () => {
    if (step < 5) setStep(step + 1);
  };

  const handlePrev = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = () => {
    console.log('Submitting listing:', formData);
    onClose();
    setStep(1);
  };

  return (
    <Modal show={isOpen} onHide={onClose} size="lg" centered>
      <Modal.Header closeButton>
        <Modal.Title>Add Listing</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {/* Stepper */}
        <div className="mb-4">
          <div className="d-flex justify-content-between align-items-center mb-2">
            {[1, 2, 3, 4, 5].map((s) => (
              <div key={s} className="d-flex align-items-center flex-fill">
                <div
                  className={`rounded-circle d-flex align-items-center justify-content-center fw-bold ${
                    s === step
                      ? 'bg-success text-white'
                      : s < step
                      ? 'bg-light text-success border border-success'
                      : 'bg-secondary text-white opacity-50'
                  }`}
                  style={{ width: '40px', height: '40px' }}
                >
                  {s}
                </div>
                {s < 5 && <div className="flex-fill border-top mx-2" style={{ borderWidth: '2px' }}></div>}
              </div>
            ))}
          </div>
          <div className="d-flex justify-content-between small text-muted fw-semibold">
            <span className={step === 1 ? 'text-success' : ''}>Crop Info</span>
            <span className={step === 2 ? 'text-success' : ''}>Quantity</span>
            <span className={step === 3 ? 'text-success' : ''}>Photos</span>
            <span className={step === 4 ? 'text-success' : ''}>Location</span>
            <span className={step === 5 ? 'text-success' : ''}>Review</span>
          </div>
        </div>

        {/* Step 1: Crop Info */}
        {step === 1 && (
          <>
            <Form.Group className="mb-3">
              <Form.Label>Crop Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="e.g., Organic Tomatoes"
                value={formData.crop}
                onChange={(e) => setFormData({ ...formData, crop: e.target.value })}
              />
            </Form.Group>

            <Form.Group>
              <Form.Label>Category</Form.Label>
              <div className="d-grid gap-2" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
                {cropCategories.map((cat) => (
                  <Button
                    key={cat}
                    variant={formData.category === cat ? 'success' : 'outline-secondary'}
                    className="text-sm"
                    onClick={() => setFormData({ ...formData, category: cat })}
                  >
                    {cat}
                  </Button>
                ))}
              </div>
            </Form.Group>
          </>
        )}

        {/* Step 2: Quantity */}
        {step === 2 && (
          <>
            <div className="row">
              <div className="col-md-6">
                <Form.Group className="mb-3">
                  <Form.Label>Quantity</Form.Label>
                  <Form.Control
                    type="number"
                    placeholder="150"
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                  />
                </Form.Group>
              </div>
              <div className="col-md-6">
                <Form.Group className="mb-3">
                  <Form.Label>Unit</Form.Label>
                  <Form.Select
                    value={formData.unit}
                    onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                  >
                    {units.map((unit) => (
                      <option key={unit}>{unit}</option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </div>
            </div>

            <Form.Check
              type="checkbox"
              label="This is a donation"
              checked={formData.isDonation}
              onChange={(e) => setFormData({ ...formData, isDonation: e.target.checked })}
            />

            {!formData.isDonation && (
              <Form.Group className="mt-3">
                <Form.Label>Price</Form.Label>
                <Form.Control
                  type="number"
                  placeholder="45"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                />
              </Form.Group>
            )}
          </>
        )}

        {/* Step 3: Photos */}
        {step === 3 && (
          <div className="text-center border border-2 border-secondary rounded p-5">
            <Upload size={48} className="mb-3 text-secondary" />
            <p className="text-muted mb-0">Drop photos here or click to upload</p>
            <small className="text-secondary">Up to 5 photos, max 5MB each</small>
          </div>
        )}

        {/* Step 4: Location */}
        {step === 4 && (
          <>
            <Form.Group className="mb-3">
              <Form.Label>Location</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter pickup address"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              />
            </Form.Group>

            <div className="d-flex justify-content-center align-items-center bg-light rounded" style={{ height: '250px' }}>
              <MapPin size={48} className="text-secondary" />
            </div>

            <Form.Group className="mt-3">
              <Form.Label>Logistics</Form.Label>
              {logisticsOptions.map((option) => (
                <Form.Check
                  key={option}
                  type="checkbox"
                  label={option}
                  checked={formData.logistics.includes(option)}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setFormData({ ...formData, logistics: [...formData.logistics, option] });
                    } else {
                      setFormData({
                        ...formData,
                        logistics: formData.logistics.filter((l) => l !== option),
                      });
                    }
                  }}
                />
              ))}
            </Form.Group>
          </>
        )}

        {/* Step 5: Review */}
        {step === 5 && (
          <>
            <div className="bg-light border rounded p-3 mb-3">
              <h5>Listing Preview</h5>
              <ul className="list-unstyled small">
                <li><strong>Crop:</strong> {formData.crop}</li>
                <li><strong>Category:</strong> {formData.category}</li>
                <li><strong>Quantity:</strong> {formData.quantity} {formData.unit}</li>
                {!formData.isDonation && <li><strong>Price:</strong> ₹{formData.price}/{formData.unit}</li>}
                {formData.isDonation && <li className="text-warning">✓ Marked as Donation</li>}
                <li><strong>Location:</strong> {formData.location || 'Not specified'}</li>
                <li><strong>Logistics:</strong> {formData.logistics.join(', ') || 'None selected'}</li>
              </ul>
            </div>

            <Form.Control
              as="textarea"
              rows={3}
              placeholder="Additional notes..."
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            />
          </>
        )}
      </Modal.Body>

      <Modal.Footer className="d-flex justify-content-between">
        <Button variant="outline-secondary" disabled={step === 1} onClick={handlePrev}>
          Previous
        </Button>
        <div className="d-flex gap-2">
          <Button variant="outline-success" onClick={onClose}>
            <Save size={16} className="me-2" />
            Save Draft
          </Button>
          {step < 5 ? (
            <Button variant="success" onClick={handleNext}>
              Next
            </Button>
          ) : (
            <Button variant="success" onClick={handleSubmit}>
              <Send size={16} className="me-2" />
              Publish
            </Button>
          )}
        </div>
      </Modal.Footer>
    </Modal>
  );
}
