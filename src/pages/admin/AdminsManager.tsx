import { useEffect, useState } from 'react';
import { fetchAdmins, createAdmin, deleteAdmin } from '../../lib/adminApi';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { useToast } from "@/hooks/use-toast";
import { Loader2, Plus, Trash2, ShieldCheck, UserPlus } from 'lucide-react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogClose
} from "@/components/ui/dialog";

const AdminsManager = () => {
    const [admins, setAdmins] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();
    const [newAdmin, setNewAdmin] = useState({ username: '', password: '' });

    useEffect(() => {
        loadAdmins();
    }, []);

    const loadAdmins = async () => {
        try {
            const data = await fetchAdmins();
            setAdmins(data);
        } catch (error) {
            console.error(error);
            toast({ variant: 'destructive', title: "Error", description: "Failed to load admin accounts." });
        } finally {
            setLoading(false);
        }
    };

    const handleCreateAdmin = async () => {
        if (!newAdmin.username || !newAdmin.password) {
            toast({ variant: 'destructive', title: "Validation Error", description: "Username and password are required." });
            return;
        }

        try {
            const created = await createAdmin(newAdmin);
            setAdmins([...admins, created]);
            setNewAdmin({ username: '', password: '' });
            toast({ title: "Success", description: `Admin account '${created.username}' created successfully.` });
        } catch (error: any) {
            toast({ variant: 'destructive', title: "Creation Failed", description: error.message });
        }
    };

    const handleDeleteAdmin = async (id: number | string, username: string) => {
        if (!confirm(`Are you sure you want to delete admin '${username}'?`)) return;

        try {
            await deleteAdmin(id);
            setAdmins(admins.filter(a => a.id !== id));
            toast({ title: "Deleted", description: `Admin account '${username}' removed.` });
        } catch (error: any) {
            toast({ variant: 'destructive', title: "Delete Failed", description: error.message });
        }
    };

    if (loading) return <div className="flex justify-center p-8"><Loader2 className="animate-spin" /></div>;

    return (
        <div className="space-y-6 max-w-4xl mx-auto">
            <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <ShieldCheck className="w-8 h-8 text-teal-600" />
                    <h2 className="text-3xl font-bold">Admin Management</h2>
                </div>

                <Dialog>
                    <DialogTrigger asChild>
                        <Button className="bg-teal-600 hover:bg-teal-700">
                            <UserPlus className="w-4 h-4 mr-2" /> Create New Admin
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Create Admin Account</DialogTitle>
                            <DialogDescription>Add a new administrator to the portal.</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                            <div className="space-y-2">
                                <Label htmlFor="username">Username</Label>
                                <Input
                                    id="username"
                                    placeholder="e.g. manager_xyz"
                                    value={newAdmin.username}
                                    onChange={e => setNewAdmin({ ...newAdmin, username: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="password">Password</Label>
                                <Input
                                    id="password"
                                    type="password"
                                    placeholder="Secure password"
                                    value={newAdmin.password}
                                    onChange={e => setNewAdmin({ ...newAdmin, password: e.target.value })}
                                />
                            </div>
                        </div>
                        <DialogFooter>
                            <DialogClose asChild>
                                <Button onClick={handleCreateAdmin}>Create Account</Button>
                            </DialogClose>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                {admins.map((admin) => (
                    <Card key={admin.id} className="border-teal-100 dark:border-zinc-800">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Administrator</CardTitle>
                            <ShieldCheck className="h-4 w-4 text-teal-600" />
                        </CardHeader>
                        <CardContent>
                            <div className="flex justify-between items-center">
                                <div>
                                    <p className="text-2xl font-bold">{admin.username}</p>
                                    <p className="text-xs text-muted-foreground">ID: {admin.id}</p>
                                </div>
                                {admin.username !== 'AKASH' && (
                                    <Button
                                        variant="outline"
                                        size="icon"
                                        onClick={() => handleDeleteAdmin(admin.id, admin.username)}
                                        className="text-destructive hover:bg-destructive/10"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </Button>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <Card className="bg-teal-50/50 dark:bg-teal-900/10 border-teal-200 dark:border-teal-900/30">
                <CardContent className="p-4 flex gap-3 text-sm text-teal-800 dark:text-teal-300">
                    <ShieldCheck className="w-5 h-5 flex-shrink-0" />
                    <div>
                        <p className="font-bold">Security Note</p>
                        <p>Only share admin credentials with trusted personnel. Each admin has full access to delete services, manage bookings, and create other admins.</p>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default AdminsManager;
