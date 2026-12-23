const API_URL = (import.meta.env.VITE_API_URL || '/api').replace(/\/$/, '');

export const fetchServices = async () => {
    const response = await fetch(`${API_URL}/services`);
    if (!response.ok) {
        throw new Error('Network response was not ok');
    }
    return response.json();
};

export const fetchCombos = async () => {
    const response = await fetch(`${API_URL}/combos`);
    if (!response.ok) {
        throw new Error('Network response was not ok');
    }
    return response.json();
};

export const createBooking = async (data: any) => {
    const response = await fetch(`${API_URL}/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    if (!response.ok) {
        throw new Error('Booking failed');
    }
    return response.json();
};

export const fetchGallery = async () => {
    const response = await fetch(`${API_URL}/gallery`);
    if (!response.ok) {
        throw new Error('Failed to fetch gallery');
    }
    return response.json();
};
