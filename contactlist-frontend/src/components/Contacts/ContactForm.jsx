import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { contactService } from '../../services/auth';
import toast from 'react-hot-toast';

const ContactForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [loadingContact, setLoadingContact] = useState(false);
  const [formData, setFormData] = useState({
    Name: '',
    Phone: '',
    Email: '',
    Address: '',
    Tags: '',
    Notes: '',
  });

  useEffect(() => {
    if (id) {
      loadContact();
    }
  }, [id]);

  const loadContact = async () => {
    try {
      setLoadingContact(true);
      const contacts = await contactService.getAllContacts();
      const contact = contacts.find(c => c.ID === parseInt(id));
      if (contact) {
        setFormData({
          Name: contact.Name || '',
          Phone: contact.Phone || '',
          Email: contact.Email || '',
          Address: contact.Address || '',
          Tags: contact.Tags || '',
          Notes: contact.Notes || '',
        });
      } else {
        toast.error('Contact not found');
        navigate('/contacts');
      }
    } catch (error) {
      toast.error('Failed to load contact');
      navigate('/contacts');
    } finally {
      setLoadingContact(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.Name.trim()) {
      toast.error('Name is required');
      return;
    }

    setLoading(true);

    try {
      if (id) {
        await contactService.updateContact(id, formData);
        toast.success('Contact updated successfully');
      } else {
        await contactService.createContact(formData);
        toast.success('Contact created successfully');
      }
      navigate('/contacts');
    } catch (error) {
      console.error('Save error:', error);
      toast.error(id ? 'Failed to update contact' : 'Failed to create contact');
    } finally {
      setLoading(false);
    }
  };

  if (loadingContact) {
    return <div className="spinner"></div>;
  }

  return (
    <div className="form-container">
      <h2>{id ? 'Edit Contact' : 'Add New Contact'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name *</label>
          <input
            type="text"
            name="Name"
            value={formData.Name}
            onChange={handleChange}
            required
            placeholder="Enter contact name"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Phone</label>
            <input
              type="tel"
              name="Phone"
              value={formData.Phone}
              onChange={handleChange}
              placeholder="+94 XX XXX XXXX"
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="Email"
              value={formData.Email}
              onChange={handleChange}
              placeholder="email@example.com"
            />
          </div>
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

        <div className="form-row">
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
        </div>

        <div className="form-group">
          <label>Notes</label>
          <textarea
            name="Notes"
            value={formData.Notes}
            onChange={handleChange}
            rows="3"
            placeholder="Additional notes..."
            style={{ width: '100%', padding: '8px', borderRadius: '5px', border: '1px solid #ddd' }}
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn" disabled={loading}>
            {loading ? 'Saving...' : (id ? 'Update Contact' : 'Create Contact')}
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => navigate('/contacts')}
            style={{ background: '#6c757d' }}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;