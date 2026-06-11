import React, { useState, useEffect } from 'react';
import { FaTimes, FaPaperPlane } from 'react-icons/fa';

function QuoteModal({ isOpen, onClose, initialInsuranceType }) {
  const [formData, setFormData] = useState({
    fullName: '',
    emailAddress: '',
    phoneNumber: '',
    insuranceType: '',
    coverageAmount: '',
    city: '',
    message: '',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isOpen) {
      setFormData({
        fullName: '',
        emailAddress: '',
        phoneNumber: '',
        insuranceType: initialInsuranceType || '',
        coverageAmount: '',
        city: '',
        message: '',
      });
      setErrors({});
    }
  }, [isOpen, initialInsuranceType]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.emailAddress.trim()) {
      newErrors.emailAddress = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.emailAddress)) {
      newErrors.emailAddress = 'Invalid email address';
    }
    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone number is required';
    }
    if (!formData.insuranceType) {
      newErrors.insuranceType = 'Please select an insurance type';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    // Format message for WhatsApp
    const messageText = `*New Quote Request - Trust Care Pro*
----------------------------------
*Name:* ${formData.fullName}
*Email:* ${formData.emailAddress}
*Phone:* ${formData.phoneNumber}
*Insurance Type:* ${formData.insuranceType}
*Coverage Amount:* ${formData.coverageAmount || 'Not Selected'}
*City:* ${formData.city || 'Not Provided'}
*Message:* ${formData.message || 'No additional message'}`;

    // WhatsApp endpoint setup (using placeholder target support phone number +91 98765 43210 -> '919876543210')
    const whatsappNumber = '919876543210';
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(messageText)}`;

    // Open WhatsApp in new tab
    window.open(whatsappUrl, '_blank');
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close modal">
          <FaTimes />
        </button>

        <form onSubmit={handleSubmit} className="quote-form">
          <div className="form-row">
            <div className="form-group">
              <label>FULL NAME *</label>
              <input
                type="text"
                name="fullName"
                placeholder="Enter you full name"
                value={formData.fullName}
                onChange={handleChange}
                className={errors.fullName ? 'input-error' : ''}
              />
              {errors.fullName && <span className="error-text">{errors.fullName}</span>}
            </div>

            <div className="form-group">
              <label>EMAIL ADDRESS *</label>
              <input
                type="email"
                name="emailAddress"
                placeholder="Enter your email"
                value={formData.emailAddress}
                onChange={handleChange}
                className={errors.emailAddress ? 'input-error' : ''}
              />
              {errors.emailAddress && <span className="error-text">{errors.emailAddress}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>PHONE NUMBER *</label>
              <input
                type="tel"
                name="phoneNumber"
                placeholder="Enter your phone number"
                value={formData.phoneNumber}
                onChange={handleChange}
                className={errors.phoneNumber ? 'input-error' : ''}
              />
              {errors.phoneNumber && <span className="error-text">{errors.phoneNumber}</span>}
            </div>

            <div className="form-group">
              <label>INSURANCE TYPE *</label>
              <select
                name="insuranceType"
                value={formData.insuranceType}
                onChange={handleChange}
                className={errors.insuranceType ? 'input-error' : ''}
              >
                <option value="">Select Insurance Type</option>
                <option value="Health Insurance">Health Insurance</option>
                <option value="Life Insurance">Life Insurance</option>
                <option value="Property Insurance">Property Insurance</option>
                <option value="Car Insurance">Car Insurance</option>
                <option value="Other Insurance">Other Insurance</option>
              </select>
              {errors.insuranceType && <span className="error-text">{errors.insuranceType}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>COVERAGE AMOUNT</label>
              <select
                name="coverageAmount"
                value={formData.coverageAmount}
                onChange={handleChange}
              >
                <option value="">Select Amount</option>
                <option value="₹1 Lakh - ₹5 Lakhs">₹1 Lakh - ₹5 Lakhs</option>
                <option value="₹5 Lakhs - ₹10 Lakhs">₹5 Lakhs - ₹10 Lakhs</option>
                <option value="₹10 Lakhs - ₹20 Lakhs">₹10 Lakhs - ₹20 Lakhs</option>
                <option value="₹20 Lakhs - ₹50 Lakhs">₹20 Lakhs - ₹50 Lakhs</option>
                <option value="₹50 Lakhs+">₹50 Lakhs+</option>
              </select>
            </div>

            <div className="form-group">
              <label>CITY</label>
              <input
                type="text"
                name="city"
                placeholder=" Enter Your city"
                value={formData.city}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group full-width">
            <label>MESSAGE</label>
            <textarea
              name="message"
              placeholder="Tell us about your insurance needs..."
              rows="4"
              value={formData.message}
              onChange={handleChange}
            ></textarea>
          </div>

          <button type="submit" className="btn btn-gold form-submit-btn">
            <FaPaperPlane className="submit-icon" />
            Get Free Quote
          </button>
        </form>
      </div>
    </div>
  );
}

export default QuoteModal;
