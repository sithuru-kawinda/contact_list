import React from 'react';
import { useNavigate } from 'react-router-dom';

const ContactCard = ({ contact, onDelete }) => {
  const navigate = useNavigate();

  return (
    <div className="contact-card">
      <h3>{contact.Name}</h3>
      
      {contact.Phone && (
        <div className="contact-detail">
          <span>📞</span>
          <span>{contact.Phone}</span>
        </div>
      )}
      
      {contact.Email && (
        <div className="contact-detail">
          <span>✉️</span>
          <span>{contact.Email}</span>
        </div>
      )}
      
      {contact.Address && (
        <div className="contact-detail">
          <span>📍</span>
          <span>{contact.Address}</span>
        </div>
      )}
      
      <div className="contact-actions">
        <button 
          className="btn-secondary btn-sm" 
          onClick={() => navigate(`/contacts/edit/${contact.ID}`)}
        >
          Edit
        </button>
        <button 
          className="btn-danger btn-sm" 
          onClick={() => onDelete(contact.ID)}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default ContactCard;