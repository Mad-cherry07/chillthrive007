import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import BookingSuccess from '@/pages/BookingSuccess';

describe('BookingSuccess', () => {
  it('does not claim that an email was sent', () => {
    render(
      <MemoryRouter>
        <BookingSuccess />
      </MemoryRouter>
    );

    expect(screen.getByText('Booking Request Received!')).toBeInTheDocument();
    expect(screen.getByText(/will confirm availability/i)).toBeInTheDocument();
    expect(screen.queryByText(/confirmation email/i)).not.toBeInTheDocument();
  });
});
