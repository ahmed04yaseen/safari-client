const getAuthHeaders = () => {
  const token = localStorage.getItem('safari_token');
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
  };
};

export const fetchGET = async (url) => {
  const response = await fetch(`${import.meta.env.VITE_PUBLIC_BASEURL}/api/${url}`, {
    method: 'GET',
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Something went wrong');
  }

  return response.json();
};

export const fetchPOST = async (url, data) => {
  const response = await fetch(`${import.meta.env.VITE_PUBLIC_BASEURL}/api/${url}`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || errorData.error || 'Something went wrong');
  }

  return response.json();
};

export const fetchPUT = async (url, data) => {
  const response = await fetch(`${import.meta.env.VITE_PUBLIC_BASEURL}/api/${url}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Something went wrong');
  }

  return response.json();
};

export const fetchDELETE = async (url) => {
  const response = await fetch(`${import.meta.env.VITE_PUBLIC_BASEURL}/api/${url}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Something went wrong');
  }

  return response.json();
};

export const fetchPOSTFORM = async (url, formData) => {
  const token = localStorage.getItem('safari_token');

  const response = await fetch(`${import.meta.env.VITE_PUBLIC_BASEURL}/api/${url}`, {
    method: 'POST',
    headers: {
      ...(token && { Authorization: `Bearer ${token}` }), // Do NOT set Content-Type for FormData
    },
    body: formData,
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Something went wrong');
  }

  return response.json();
};