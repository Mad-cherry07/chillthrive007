export const fetchServices = async () => {
    const response = await fetch('/api/services');
    if (!response.ok) {
        throw new Error('Network response was not ok');
    }
    return response.json();
};

export const fetchCombos = async () => {
    const response = await fetch('/api/combos');
    if (!response.ok) {
        throw new Error('Network response was not ok');
    }
    return response.json();
};

export const createBooking = async (data: any) => {
    const response = await fetch('/api/bookings', {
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
    const response = await fetch('/api/gallery');
    if (!response.ok) {
        throw new Error('Failed to fetch gallery');
    }
    return response.json();
};
