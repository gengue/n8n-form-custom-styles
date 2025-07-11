'use client';

import React, { useState } from 'react';

interface MockN8nFormProps {
  cssVariables: Record<string, string>;
}

interface FormData {
  email: string;
  name: string;
  message: string;
}

interface FormErrors {
  email?: string;
  name?: string;
  message?: string;
}

export default function MockN8nForm({ cssVariables }: MockN8nFormProps) {
  const [formData, setFormData] = useState<FormData>({
    email: '',
    name: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [showError, setShowError] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: value,
    }));
    // Clear error for this field when user starts typing
    if (errors[id as keyof FormErrors]) {
      setErrors(prev => ({
        ...prev,
        [id]: undefined,
      }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }
    
    setErrors(newErrors);
    const hasErrors = Object.keys(newErrors).length > 0;
    setShowError(hasErrors);
    
    return !hasErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      setSubmitted(true);
      // Reset after 3 seconds to allow testing again
      setTimeout(() => {
        setSubmitted(false);
        setFormData({ email: '', name: '', message: '' });
      }, 3000);
    }
  };
  return (
    <div 
      className="n8n-form-container"
      style={cssVariables as React.CSSProperties}
    >
      <div className="n8n-form-wrapper">
        {/* Test Notice */}
        <div className="n8n-test-notice">
          This is a test version of your form
        </div>

        {/* Form Card */}
        <div className="n8n-form-card">
          {/* Header */}
          <div className="n8n-form-header">
            <h1>Contact us</h1>
            <p className="n8n-form-subheader">We&apos;ll get back to you soon!</p>
          </div>

          {/* Form Fields */}
          <form className="n8n-form" onSubmit={handleSubmit}>
            {/* Email Field */}
            <div className="n8n-form-group">
              <label htmlFor="email">
                Email <span className="n8n-required">*</span>
              </label>
              <input 
                type="email" 
                id="email" 
                value={formData.email}
                onChange={handleInputChange}
                className={`n8n-form-input ${errors.email ? 'n8n-input-error' : ''}`}
              />
            </div>

            {/* Name Field */}
            <div className="n8n-form-group">
              <label htmlFor="name">
                Name <span className="n8n-required">*</span>
              </label>
              <input 
                type="text" 
                id="name" 
                value={formData.name}
                onChange={handleInputChange}
                className={`n8n-form-input ${errors.name ? 'n8n-input-error' : ''}`}
              />
            </div>

            {/* Message Field */}
            <div className="n8n-form-group">
              <label htmlFor="message">
                Message <span className="n8n-required">*</span>
              </label>
              <textarea 
                id="message" 
                rows={4}
                value={formData.message}
                onChange={handleInputChange}
                className={`n8n-form-input ${errors.message ? 'n8n-input-error' : ''}`}
              />
            </div>

            {/* Error Message */}
            <div className={`n8n-error-message ${showError ? 'show' : ''}`}>
              Please fill in all required fields
            </div>

            {/* Success Message */}
            {submitted && (
              <div className="n8n-success-message">
                Form submitted successfully! 🎉
              </div>
            )}

            {/* Submit Button */}
            <button type="submit" className="n8n-submit-btn">
              {submitted ? 'Submitted!' : 'Submit'}
            </button>
          </form>

          {/* Footer */}
          <div className="n8n-form-footer">
            <span className="n8n-footer-text">Form automated with </span>
            <span className="n8n-footer-brand">n8n</span>
          </div>
        </div>
      </div>
    </div>
  );
}