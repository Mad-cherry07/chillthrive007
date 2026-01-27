import { useEffect, useState } from 'react';
import { getStats, createStat, updateStat, deleteStat } from '../../lib/adminApi';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { useToast } from "@/hooks/use-toast";
import { Loader2, Trash2, Plus, Save } from 'lucide-react';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogFooter,
} from "@/components/ui/dialog"

const StatsManager = () => {
    const [stats, setStats] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();
    const [newStat, setNewStat] = useState({ label: '', value: '', icon: 'CheckCircle' });
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    useEffect(() => {
        loadStats();
    }, []);

    const loadStats = async () => {
        try {
            const data = await getStats();
            setStats(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleCreate = async () => {
        try {
            const created = await createStat(newStat);
            setStats([...stats, created]);
            setIsDialogOpen(false);
            setNewStat({ label: '', value: '', icon: 'CheckCircle' });
            toast({ title: "Stat Created" });
        } catch (error) {
            toast({ variant: 'destructive', title: "Error creating stat" });
        }
    };

    const handleUpdate = async (id: number, data: any) => {
        try {
            await updateStat(id, data);
            toast({ title: "Stat Updated" });
        } catch (error) {
            toast({ variant: 'destructive', title: "Error updating stat" });
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm('Are you sure?')) return;
        try {
            await deleteStat(id);
            setStats(stats.filter(s => s.id !== id));
            toast({ title: "Stat Deleted" });
        } catch (error) {
            toast({ variant: 'destructive', title: "Error deleting stat" });
        }
    };

    if (loading) return <div className="flex justify-center p-8"><Loader2 className="animate-spin" /></div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold">Manage Stats</h2>
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogTrigger asChild>
                        <Button><Plus className="w-4 h-4 mr-2" /> Add Stat</Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Add New Statistic</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                            <div className="space-y-2">
                                <Label>Label</Label>
                                <Input value={newStat.label} onChange={(e) => setNewStat({ ...newStat, label: e.target.value })} placeholder="Happy Clients" />
                            </div>
                            <div className="space-y-2">
                                <Label>Value</Label>
                                <Input value={newStat.value} onChange={(e) => setNewStat({ ...newStat, value: e.target.value })} placeholder="100+" />
                            </div>
                            <div className="space-y-2">
                                <Label>Icon (Lucide name)</Label>
                                <Input value={newStat.icon} onChange={(e) => setNewStat({ ...newStat, icon: e.target.value })} placeholder="Users" />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button onClick={handleCreate}>Create</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat) => (
                    <Card key={stat.id}>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium">Stat #{stat.id}</CardTitle>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500" onClick={() => handleDelete(stat.id)}>
                                <Trash2 className="w-4 h-4" />
                            </Button>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label>Label</Label>
                                <Input
                                    value={stat.label}
                                    onChange={(e) => {
                                        const updated = stats.map(s => s.id === stat.id ? { ...s, label: e.target.value } : s);
                                        setStats(updated);
                                    }}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Value</Label>
                                <Input
                                    value={stat.value}
                                    onChange={(e) => {
                                        const updated = stats.map(s => s.id === stat.id ? { ...s, value: e.target.value } : s);
                                        setStats(updated);
                                    }}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Icon Name</Label>
                                <Input
                                    value={stat.icon}
                                    onChange={(e) => {
                                        const updated = stats.map(s => s.id === stat.id ? { ...s, icon: e.target.value } : s);
                                        setStats(updated);
                                    }}
                                />
                            </div>
                            <Button className="w-full mt-4" onClick={() => handleUpdate(stat.id, stat)}>
                                <Save className="w-4 h-4 mr-2" /> Update
                            </Button>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default StatsManager;
