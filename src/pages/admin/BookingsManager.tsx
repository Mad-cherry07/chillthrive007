import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { useToast } from "@/hooks/use-toast";
import { Loader2, Calendar, Clock, User, Phone, Mail } from 'lucide-react';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogDescription
} from "@/components/ui/dialog"
import { updateBookingStatus, exportBookings, fetchBookingsAdmin } from '@/lib/adminApi';

const BookingsManager = () => {
    const { toast } = useToast();
    const [bookings, setBookings] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedBooking, setSelectedBooking] = useState<any>(null);

    useEffect(() => {
        loadBookings();
    }, []);

    const loadBookings = async () => {
        try {
            const data = await fetchBookingsAdmin();
            setBookings(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusChange = async (bookingId: string, status: 'pending' | 'confirmed' | 'completed' | 'cancelled') => {
        try {
            const updated = await updateBookingStatus(bookingId, { status });
            setBookings(current => current.map(booking => booking.id === bookingId ? updated : booking));
            if (selectedBooking?.id === bookingId) setSelectedBooking(updated);
            toast({ title: 'Status updated', description: `Booking status has been updated to ${status}.` });
        } catch (error) {
            console.error(error);
            toast({ title: 'Error updating status', description: 'Please try again later.', variant: 'destructive' });
        }
    };

    const handleExport = async () => {
        try {
            const blob = await exportBookings();
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = 'chill-thrive-bookings.csv';
            link.click();
            URL.revokeObjectURL(url);
            toast({ title: 'Export successful', description: 'Bookings have been exported as CSV.' });
        } catch (error) {
            console.error(error);
            toast({ title: 'Error exporting bookings', description: 'Please try again later.', variant: 'destructive' });
        }
    };

    if (loading) return <div className="flex justify-center p-8"><Loader2 className="animate-spin" /></div>;

    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold">Bookings</h2>
            <div className="flex justify-between items-center">
                <Button onClick={handleExport} variant="outline" className="flex items-center gap-2">
                    <Mail className="w-4 h-4" /> Export Bookings
                </Button>
            </div>
            <div className="grid gap-4">
                {bookings.map((booking) => (
                    <Card key={booking.id} className="cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors" onClick={() => setSelectedBooking(booking)}>
                        <CardHeader className="flex flex-row items-center justify-between py-4">
                            <div className="flex flex-col">
                                <CardTitle className="text-lg">{booking.serviceName}</CardTitle>
                                <span className="text-sm text-gray-500">{new Date(booking.createdAt).toLocaleDateString()}</span>
                            </div>
                            <div className="flex items-center gap-4 text-sm">
                                <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {booking.date}</span>
                                <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {booking.time}</span>
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${booking.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                                    booking.status === 'cancelled' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                                    }`}>
                                    {booking.status.toUpperCase()}
                                </span>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-col gap-2">
                                <div className="flex justify-between">
                                    <span className="text-sm text-gray-500">Client:</span>
                                    <span className="text-sm">{booking.name}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-sm text-gray-500">Email:</span>
                                    <span className="text-sm">{booking.email}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-sm text-gray-500">Phone:</span>
                                    <span className="text-sm">{booking.phone}</span>
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="flex justify-between">
                            <Button variant="outline" size="sm" onClick={(e) => { e.stopPropagation(); void handleExport(); }}>
                                <Mail className="w-4 h-4" /> Export
                            </Button>
                            <select value={booking.status} onChange={(e) => handleStatusChange(booking.id, e.target.value as any)} className="border rounded-md text-sm">
                                <option value="pending">Pending</option>
                                <option value="confirmed">Confirmed</option>
                                <option value="completed">Completed</option>
                                <option value="cancelled">Cancelled</option>
                            </select>
                        </CardFooter>
                    </Card>
                ))}
            </div>

            <Dialog open={!!selectedBooking} onOpenChange={(open) => !open && setSelectedBooking(null)}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Booking Details #{selectedBooking?.id}</DialogTitle>
                        <DialogDescription>
                            Service: {selectedBooking?.serviceName}
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <Label className="text-gray-500">Client Name</Label>
                                <div className="flex items-center gap-2"><User className="w-4 h-4" /> {selectedBooking?.name}</div>
                            </div>
                            <div>
                                <Label className="text-gray-500">Phone</Label>
                                <div className="flex items-center gap-2"><Phone className="w-4 h-4" /> {selectedBooking?.phone}</div>
                            </div>
                            <div>
                                <Label className="text-gray-500">Email</Label>
                                <div className="flex items-center gap-2"><Mail className="w-4 h-4" /> {selectedBooking?.email}</div>
                            </div>
                            <div>
                                <Label className="text-gray-500">Status</Label>
                                <div>{selectedBooking?.status}</div>
                            </div>
                        </div>
                        <div className="border-t pt-4">
                            <Label className="text-gray-500">Schedule</Label>
                            <div className="flex gap-4 mt-1">
                                <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {selectedBooking?.date}</span>
                                <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {selectedBooking?.time}</span>
                            </div>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    );
};

export default BookingsManager;
