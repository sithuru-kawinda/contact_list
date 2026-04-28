import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { contactService } from '../../services/auth';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';

const PALETTES = [
  { bg: '#DBEAFE', text: '#1E40AF' },
  { bg: '#D1FAE5', text: '#065F46' },
  { bg: '#FEF3C7', text: '#92400E' },
  { bg: '#EDE9FE', text: '#5B21B6' },
  { bg: '#FCE7F3', text: '#9D174D' },
  { bg: '#FFEDD5', text: '#9A3412' },
  { bg: '#E0F2FE', text: '#0C4A6E' },
  { bg: '#F0FDF4', text: '#14532D' },
];

const getInitials = (name) =>
  name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

const getAvatarColor = (name) => {
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) % PALETTES.length;
  return PALETTES[h];
};

const Avatar = ({ name, size = 48 }) => {
  const { bg, text } = getAvatarColor(name);
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: bg,
        color: text,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 600,
        fontSize: size * 0.33,
        flexShrink: 0,
        letterSpacing: '0.03em',
        userSelect: 'none',
      }}
    >
      {getInitials(name)}
    </div>
  );
};

const ContactList = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredContacts, setFilteredContacts] = useState([]);
  const { logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    loadContacts();
  }, []);

  useEffect(() => {
    if (searchTerm) {
      const filtered = contacts.filter((contact) =>
        contact.Name.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredContacts(filtered);
    } else {
      setFilteredContacts(contacts);
    }
  }, [searchTerm, contacts]);

  const loadContacts = async () => {
    try {
      setLoading(true);
      const data = await contactService.getAllContacts();
      setContacts(data);
      setFilteredContacts(data);
    } catch (error) {
      toast.error('Failed to load contacts');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (window.confirm(`Delete "${name}"?`)) {
      try {
        await contactService.deleteContact(id);
        toast.success('Contact deleted');
        loadContacts();
      } catch (error) {
        toast.error('Delete failed');
      }
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
    toast.success('Logged out');
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading contacts...</p>
      </div>
    );
  }

  return (
    <div className="contacts-page">
      <div className="contacts-header">
        <div>
          <h1>📱 My Contacts</h1>
          <p className="contact-count">{filteredContacts.length} contacts</p>
        </div>
        <div className="header-buttons">
          <Link to="/add-contact" className="btn-add">➕ Add Contact</Link>
          <button onClick={handleLogout} className="btn-logout">🚪 Logout</button>
        </div>
      </div>

      <div className="search-box">
        <input
          type="text"
          placeholder="🔍 Search contacts by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      {filteredContacts.length === 0 ? (
        <div className="empty-contacts">
          <div className="empty-icon">📭</div>
          <h3>No contacts found</h3>
          {searchTerm ? (
            <p>No contacts matching "{searchTerm}"</p>
          ) : (
            <p>Add your first contact to get started</p>
          )}
          {!searchTerm && (
            <Link to="/add-contact" className="btn-add-first">
              Add Your First Contact
            </Link>
          )}
        </div>
      ) : (
        <div className="contacts-grid">
          {filteredContacts.map((contact) => (
            <div key={contact.ID} className="contact-card">
              <div className="contact-card-top">
                <Avatar name={contact.Name} size={48} />
                <div className="contact-header-info">
                  <h3>{contact.Name}</h3>
                  {contact.Tags && (
                    <p className="contact-tags">🏷️ {contact.Tags}</p>
                  )}
                </div>
              </div>

              <div className="contact-info">
                {contact.Phone && <p>📞   {contact.Phone}</p>}
                {contact.Email && <p>✉️   {contact.Email}</p>}
                {contact.Address && <p>📍 {contact.Address}</p>}
                {contact.Notes && (
                  <p className="contact-notes">📝 {contact.Notes}</p>
                )}
              </div>

              <div className="contact-actions">
                <Link to={`/edit-contact/${contact.ID}`} className="btn-edit">
                  ✏️ Edit
                </Link>
                <button
                  onClick={() => handleDelete(contact.ID, contact.Name)}
                  className="btn-delete"
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ContactList;