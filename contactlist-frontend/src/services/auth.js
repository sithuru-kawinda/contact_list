import api from './api';

export const authService = {
  async register(name, email, password) {
    const response = await api.post('/register', {
      name,
      email,
      password,
    });
    return response.data;
  },

  async login(email, password) {
    const response = await api.post('/login', {
      email,
      password,
    });
    return response.data;
  },

  async refreshToken(refreshToken) {
    const response = await api.post('/refresh', {
      refresh_token: refreshToken,
    });
    return response.data; // get new access token
  },

  logout() {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
  },
};

export const contactService = {
  async getAllContacts() {
    const response = await api.get('/contacts');
    return response.data;
  },

  async createContact(contact) {
    const response = await api.post('/contacts', contact);
    return response.data;
  },

  async updateContact(id, contact) {
    // Make sure ID is sent correctly
    const response = await api.put(`/contacts/${id}`, contact);
    return response.data;
  },

  async deleteContact(id) {
    const response = await api.delete(`/contacts/${id}`);
    return response.data;
  },

  async searchContacts(query) {
    const response = await api.get(`/contacts/search?q=${encodeURIComponent(query)}`);
    return response.data;
  },
};