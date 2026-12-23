const API_URL = (import.meta.env.VITE_API_URL || '/api').replace(/\/$/, '');

const getHeaders = () => {
    const token = localStorage.getItem('adminToken');
    return {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
    };
};

export const adminLogin = async (credentials: any) => {
    const response = await fetch(`${API_URL}/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials)
    });
    if (!response.ok) throw new Error('Login failed');
    return response.json();
};

export const updateService = async (id: string, data: any) => {
    const response = await fetch(`${API_URL}/admin/services/${id}`, {
        method: 'PUT',
        headers: getHeaders(),
        body: JSON.stringify(data)
    });
    if (!response.ok) {
        const text = await response.text();
        try {
            const errorData = JSON.parse(text);
            const error: any = new Error(errorData.error || 'Failed to update service');
            error.details = errorData.details;
            throw error;
        } catch (e: any) {
            if (e.details) throw e; // Already parsed and thrown above
            throw new Error(`Request failed: ${response.status} ${text || response.statusText}`);
        }
    }
    return response.json();
};

export const createService = async (data: any) => {
    const response = await fetch(`${API_URL}/admin/services`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(data)
    });
    if (!response.ok) {
        const text = await response.text();
        try {
            const errorData = JSON.parse(text);
            const error: any = new Error(errorData.error || 'Failed to create service');
            error.details = errorData.details;
            throw error;
        } catch (e: any) {
            if (e.details) throw e; // Already parsed and thrown above
            throw new Error(`Request failed: ${response.status} ${text || response.statusText}`);
        }
    }
    return response.json();
};

export const deleteService = async (id: string) => {
    const response = await fetch(`${API_URL}/admin/services/${id}`, {
        method: 'DELETE',
        headers: getHeaders()
    });
    if (!response.ok) throw new Error('Failed to delete service');
    return response.text();
};

export const uploadImage = async (file: File) => {
    const formData = new FormData();
    formData.append('image', file);
    const token = localStorage.getItem('adminToken');
    const response = await fetch(`${API_URL}/admin/upload`, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${token}`
        },
        body: formData
    });
    if (!response.ok) throw new Error('Failed to upload image');
    return response.json();
};

export const updateCombo = async (id: string, data: any) => {
    const response = await fetch(`${API_URL}/admin/combos/${id}`, {
        method: 'PUT',
        headers: getHeaders(),
        body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error('Failed to update combo');
    return response.json();
};

export const createCombo = async (data: any) => {
    const response = await fetch(`${API_URL}/admin/combos`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error('Failed to create combo');
    return response.json();
};

export const deleteCombo = async (id: string) => {
    const response = await fetch(`${API_URL}/admin/combos/${id}`, {
        method: 'DELETE',
        headers: getHeaders()
    });
    if (!response.ok) throw new Error('Failed to delete combo');
    return response.text();
};

export const getStats = async () => {
    // Public or Admin? Admin usually to manage, but using public endpoint for now if verified.
    // Admin endpoint is same structure basically. Let's use public get, admin put/post/delete.
    const response = await fetch(`${API_URL}/stats`);
    if (!response.ok) throw new Error('Failed to fetch stats');
    return response.json();
};

export const createStat = async (data: any) => {
    const response = await fetch(`${API_URL}/admin/stats`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error('Failed to create stat');
    return response.json();
};

export const updateStat = async (id: string, data: any) => {
    const response = await fetch(`${API_URL}/admin/stats/${id}`, {
        method: 'PUT',
        headers: getHeaders(),
        body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error('Failed to update stat');
    return response.json();
};

export const deleteStat = async (id: string) => {
    const response = await fetch(`${API_URL}/admin/stats/${id}`, {
        method: 'DELETE',
        headers: getHeaders()
    });
    if (!response.ok) throw new Error('Failed to delete stat');
    return response.text(); // or json
};

export const fetchAdmins = async () => {
    const response = await fetch(`${API_URL}/admin/admins`, {
        headers: getHeaders()
    });
    if (!response.ok) throw new Error('Failed to fetch admins');
    return response.json();
};

export const createAdmin = async (data: any) => {
    const response = await fetch(`${API_URL}/admin/admins`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(data)
    });
    if (!response.ok) {
        const text = await response.text();
        throw new Error(text || 'Failed to create admin');
    }
    return response.json();
};

export const deleteAdmin = async (id: number | string) => {
    const response = await fetch(`${API_URL}/admin/admins/${id}`, {
        method: 'DELETE',
        headers: getHeaders()
    });
    if (!response.ok) {
        const text = await response.text();
        throw new Error(text || 'Failed to delete admin');
    }
    return response.text();
};

export const fetchActivityLogs = async () => {
    const response = await fetch(`${API_URL}/admin/activity-logs`, {
        headers: getHeaders()
    });
    if (!response.ok) throw new Error('Failed to fetch activity logs');
    return response.json();
};

export const fetchGalleryAdmin = async () => {
    const response = await fetch(`${API_URL}/admin/gallery`, {
        headers: getHeaders()
    });
    if (!response.ok) throw new Error('Failed to fetch gallery images');
    return response.json();
};

export const addGalleryImage = async (data: any) => {
    const response = await fetch(`${API_URL}/admin/gallery`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error('Failed to add gallery image');
    return response.json();
};

export const deleteGalleryImage = async (id: string) => {
    const response = await fetch(`${API_URL}/admin/gallery/${id}`, {
        method: 'DELETE',
        headers: getHeaders()
    });
    if (!response.ok) throw new Error('Failed to delete gallery image');
    return response.text();
};

export const updateBookingStatus = async (id: string, data: { status: 'pending' | 'confirmed' | 'completed' | 'cancelled'; date?: string; time?: string }) => {
    const response = await fetch(`${API_URL}/admin/bookings/${id}`, {
        method: 'PATCH',
        headers: getHeaders(),
        body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error('Failed to update booking');
    return response.json();
};

export const exportBookings = async () => {
    const response = await fetch(`${API_URL}/admin/bookings/export`, { headers: getHeaders() });
    if (!response.ok) throw new Error('Failed to export bookings');
    return response.blob();
};

export const fetchBookingsAdmin = async () => {
    const response = await fetch(`${API_URL}/admin/bookings`, { headers: getHeaders() });
    if (!response.ok) throw new Error('Failed to fetch bookings');
    return response.json();
};
