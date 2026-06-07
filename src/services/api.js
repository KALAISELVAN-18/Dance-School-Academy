const API_BASE_URL = 'https://dance-backend-rdci.onrender.com/api';

export const authAPI = {
  register: async (userData) => {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Registration failed');
    }

    return data;
  },

  login: async (credentials) => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Login failed');
    }

    return data;
  },

  adminLogin: async (credentials) => {
    const response = await fetch(`${API_BASE_URL}/auth/admin-login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Admin login failed');
    }

    return data;
  },

  setupAdmin: async () => {
    const response = await fetch(`${API_BASE_URL}/auth/setup-admin`, {
      method: 'POST'
    });
    const data = await response.json();
    return data;
  }
};

export const userAPI = {
  getAll: async () => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_BASE_URL}/auth/users`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await response.json();
    return data;
  },

  updateRole: async (userId, role) => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_BASE_URL}/auth/users/${userId}/role`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ role })
    });
    const data = await response.json();
    return data;
  }
};

export const classAPI = {
  getAll: async () => {
    console.log('Fetching all classes...');
    const response = await fetch(`${API_BASE_URL}/classes`);
    const data = await response.json();
    console.log('Classes response:', data);
    return data;
  },

  create: async (classData) => {
    console.log('Creating class with data:', classData);
    const token = localStorage.getItem('token');
    console.log('Using token:', token ? 'Token exists' : 'No token');

    const response = await fetch(`${API_BASE_URL}/classes`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(classData)
    });

    const data = await response.json();
    console.log('Create class response:', data);
    return data;
  },

  update: async (classId, classData) => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_BASE_URL}/classes/${classId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(classData)
    });
    const data = await response.json();
    return data;
  },

  delete: async (classId) => {
    console.log('Deleting class with ID:', classId);
    const token = localStorage.getItem('token');

    const response = await fetch(`${API_BASE_URL}/classes/${classId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    const data = await response.json();
    console.log('Delete class response:', data);
    return data;
  }
};

export const registrationAPI = {
  create: async (registrationData) => {
    console.log('Creating user registration with data:', registrationData);

    const response = await fetch(`${API_BASE_URL}/registrations`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(registrationData)
    });

    const data = await response.json();
    console.log('Create registration response:', data);
    return data;
  },

  createAdmin: async (registrationData) => {
    console.log('Creating admin registration with data:', registrationData);
    const token = localStorage.getItem('token');

    const response = await fetch(`${API_BASE_URL}/registrations/admin`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(registrationData)
    });

    const data = await response.json();
    console.log('Create admin registration response:', data);
    return data;
  },

  getAll: async () => {
    console.log('Fetching all registrations...');
    const token = localStorage.getItem('token');

    const response = await fetch(`${API_BASE_URL}/registrations`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    const data = await response.json();
    console.log('Get registrations response:', data);
    return data;
  },

  delete: async (registrationId) => {
    console.log('Deleting registration with ID:', registrationId);
    const token = localStorage.getItem('token');

    const response = await fetch(`${API_BASE_URL}/registrations/${registrationId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    const data = await response.json();
    console.log('Delete registration response:', data);
    return data;
  }
};

export const instructorAPI = {
  getAll: async () => {
    const response = await fetch(`${API_BASE_URL}/instructors`);
    const data = await response.json();
    return data;
  },

  create: async (instructorData) => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_BASE_URL}/instructors`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(instructorData)
    });
    const data = await response.json();
    return data;
  },

  update: async (instructorId, instructorData) => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_BASE_URL}/instructors/${instructorId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(instructorData)
    });
    const data = await response.json();
    return data;
  },

  delete: async (instructorId) => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_BASE_URL}/instructors/${instructorId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    const data = await response.json();
    return data;
  }
};

export const classRegistrationAPI = {
  create: async (registrationData) => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_BASE_URL}/class-registration`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(registrationData)
    });
    const data = await response.json();
    return data;
  },

  getAll: async () => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_BASE_URL}/class-registration`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await response.json();
    return data;
  }
};

export const contactAPI = {
  create: async (contactData) => {
    const response = await fetch(`${API_BASE_URL}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(contactData)
    });
    const data = await response.json();
    return data;
  },

  getAll: async () => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_BASE_URL}/contact`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await response.json();
    return data;
  }
};