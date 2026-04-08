import React, { useState, useEffect } from 'react';  // form data manage and page load data fetch
import { useNavigate, useParams } from 'react-router-dom'; // navigate to other page and get id from url
import { contactService } from '../../services/auth'; // API calls
import toast from 'react-hot-toast'; // notifications

const EditContact = () => {
  const { id } = useParams();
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

  useEffect(() => {
    loadContact();
  }, [id]);

  //get all APIs from backend and fill matching id
  const loadContact = async () => {
    try {
      const contacts = await contactService.getAllContacts();
      const contact = contacts.find(c => c.ID === parseInt(id));
      if (contact) {
        setFormData(contact);
      } else {
        toast.error('Contact not found');
        navigate('/contacts');
      }
    } catch (error) {
      toast.error('Failed to load contact');
      navigate('/contacts');
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  //sent PUT request to backend 
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await contactService.updateContact(id, formData);
      toast.success('Contact updated successfully!');
      navigate('/contacts');
    } catch (error) {
      toast.error('Failed to update contact');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-page">
      <div className="form-container">
        <h2>✏️ Edit Contact</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name *</label>
            <input
              type="text"
              name="Name"
              value={formData.Name}
              onChange={handleChange}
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
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="Email"
              value={formData.Email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Address</label>
            <input
              type="text"
              name="Address"
              value={formData.Address}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Tags</label>
            <input
              type="text"
              name="Tags"
              value={formData.Tags}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Notes</label>
            <textarea
              name="Notes"
              value={formData.Notes}
              onChange={handleChange}
              rows="3"
            />
          </div>

          <div className="form-buttons">
            <button type="submit" className="btn-save" disabled={loading}>
              {loading ? 'Updating...' : '💾 Update Contact'}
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

export default EditContact;