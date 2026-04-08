import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { contactService } from '../../services/auth';
import toast from 'react-hot-toast';

const AddContact = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    Name: '',
    Phone: '',
    Email: '',
    Address: '',
    Tags: '',
    Notes: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.Name.trim()) {
      toast.error('Please enter contact name');
      return;
    }

    setLoading(true);
    try {
      await contactService.createContact(formData);
      toast.success('Contact added successfully!');
      navigate('/contacts');
    } catch (error) {
      toast.error('Failed to add contact');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-page">
      <div className="form-container">
        <h2>➕ Add New Contact</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name *</label>
            <input
              type="text"
              name="Name"
              value={formData.Name}
              onChange={handleChange}
              placeholder="Enter full name"
              required
            />
          </div>

          <div className="form-group">
            <label>Phone</label>
            <input
              type="tel"
              name="Phone"
              value={formData.Phone}
              onChange={handleChange}
              placeholder="Enter phone number"
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="Email"
              value={formData.Email}
              onChange={handleChange}
              placeholder="Enter email address"
            />
          </div>

          <div className="form-group">
            <label>Address</label>
            <input
              type="text"
              name="Address"
              value={formData.Address}
              onChange={handleChange}
              placeholder="Enter address"
            />
          </div>

          <div className="form-group">
            <label>Tags</label>
            <input
              type="text"
              name="Tags"
              value={formData.Tags}
              onChange={handleChange}
              placeholder="friend, work, family"
            />
          </div>

          <div className="form-group">
            <label>Notes</label>
            <textarea
              name="Notes"
              value={formData.Notes}
              onChange={handleChange}
              rows="3"
              placeholder="Additional notes..."
            />
          </div>

          <div className="form-buttons">
            <button type="submit" className="btn-save" disabled={loading}>
              {loading ? 'Saving...' : 'Save Contact'}
            </button>
            <button type="button" className="btn-cancel" onClick={() => navigate('/contacts')}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddContact;