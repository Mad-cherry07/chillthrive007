import { useEffect, useState } from 'react';
import { fetchCombos } from '../../lib/api';
import { updateCombo, deleteCombo, createCombo } from '../../lib/adminApi';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { useToast } from "@/hooks/use-toast";
import { Loader2, Save, Trash2, Plus, Clock, Tag, Sparkles } from 'lucide-react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogClose
} from "@/components/ui/dialog"

const ListEditor = ({ items, onChange, placeholder }: { items: string[], onChange: (items: string[]) => void, placeholder?: string }) => {
    return (
        <div className="space-y-2">
            {items?.map((item, idx) => (
                <div key={idx} className="flex gap-2">
                    <Input
                        value={item}
                        placeholder={placeholder}
                        onChange={e => {
                            const newItems = [...items];
                            newItems[idx] = e.target.value;
                            onChange(newItems);
                        }}
                    />
                    <Button
                        variant="ghost"
                        size="icon"
                        className="text-destructive hover:bg-destructive/10"
                        onClick={() => onChange(items.filter((_, i) => i !== idx))}
                    >
                        <Trash2 className="w-4 h-4" />
                    </Button>
                </div>
            ))}
            <Button variant="outline" size="sm" type="button" onClick={() => onChange([...(items || []), ''])}>
                <Plus className="w-3 h-3 mr-2" /> Add Item
            </Button>
        </div>
    );
};

const CombosManager = () => {
    const [combos, setCombos] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();

    useEffect(() => {
        loadCombos();
    }, []);

    const parseList = (val: string | any[]) => {
        if (!val) return [];
        if (Array.isArray(val)) return val;
        try {
            const parsed = JSON.parse(val);
            return Array.isArray(parsed) ? parsed : [];
        } catch {
            return [];
        }
    };

    const loadCombos = async () => {
        try {
            const data = await fetchCombos();
            // Ensure lists are parsed
            const parsedData = data.map((c: any) => ({
                ...c,
                services: parseList(c.services),
                features: parseList(c.features)
            }));
            setCombos(parsedData);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (id: string, field: string, value: any) => {
        setCombos(combos.map(c => c.id === id ? { ...c, [field]: value } : c));
    };

    const handleListChange = (id: string, field: 'services' | 'features', newList: string[]) => {
        setCombos(combos.map(c => c.id === id ? { ...c, [field]: newList } : c));
    };

    const saveCombo = async (combo: any) => {
        try {
            // Backend expects strings for these if they are arrays? Or Admin API handles it?
            // Admin API handles stringify if array. So we can send arrays.
            await updateCombo(combo.id, combo);
            toast({ title: "Combo Updated", description: "Changes saved." });
        } catch (error) {
            toast({ variant: 'destructive', title: "Error", description: "Failed to save." });
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Delete this combo?')) return;
        try {
            await deleteCombo(id);
            setCombos(combos.filter(c => c.id !== id));
            toast({ title: "Deleted", description: "Combo removed." });
        } catch (error) {
            toast({ variant: 'destructive', title: "Failed", description: "Error deleting combo." });
        }
    };

    const [newCombo, setNewCombo] = useState({
        id: '',
        title: '',
        services: [''],
        features: [''],
        originalPrice: '',
        discountedPrice: '',
        savings: '',
        duration: '',
        badge: ''
    });

    const handleCreate = async () => {
        if (!newCombo.id || !newCombo.title) {
            toast({ variant: 'destructive', title: "Validation", description: "ID and Title are required." });
            return;
        }
        try {
            const created = await createCombo(newCombo);
            // created might return strings for lists, parse them
            const parsed = {
                ...created,
                services: parseList(created.services),
                features: parseList(created.features)
            };
            setCombos([parsed, ...combos]);
            toast({ title: "Created", description: "Combo added successfully." });
        } catch (error) {
            toast({ variant: 'destructive', title: "Failed", description: "Error creating combo." });
        }
    };

    if (loading) return <div className="flex justify-center p-8"><Loader2 className="animate-spin" /></div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold">Manage Offers & Combos</h2>
                <Dialog>
                    <DialogTrigger asChild>
                        <Button className="bg-ocean-deep hover:bg-ocean-mid">
                            <Plus className="w-4 h-4 mr-2" /> Add New Combo
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                        <DialogHeader>
                            <DialogTitle>Create Combo</DialogTitle>
                            <DialogDescription>Add a new package offer.</DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-3 py-4">
                            <Input placeholder="Combo ID (e.g. ice-steam)" value={newCombo.id} onChange={e => setNewCombo({ ...newCombo, id: e.target.value })} />
                            <Input placeholder="Title" value={newCombo.title} onChange={e => setNewCombo({ ...newCombo, title: e.target.value })} />

                            <div className="space-y-2">
                                <Label>Included Services</Label>
                                <ListEditor items={newCombo.services} onChange={v => setNewCombo({ ...newCombo, services: v })} placeholder="e.g. Ice Bath" />
                            </div>

                            <div className="space-y-2">
                                <Label>Keywords/Features (Pointed)</Label>
                                <ListEditor items={newCombo.features} onChange={v => setNewCombo({ ...newCombo, features: v })} placeholder="e.g. Deep skin detoxification" />
                            </div>

                            <div className="grid grid-cols-2 gap-2">
                                <Input placeholder="Original Price" value={newCombo.originalPrice} onChange={e => setNewCombo({ ...newCombo, originalPrice: e.target.value })} />
                                <Input placeholder="Offer Price" value={newCombo.discountedPrice} onChange={e => setNewCombo({ ...newCombo, discountedPrice: e.target.value })} />
                            </div>
                            <Input placeholder="Savings text (e.g. Save ₹299)" value={newCombo.savings} onChange={e => setNewCombo({ ...newCombo, savings: e.target.value })} />
                            <Input placeholder="Duration (e.g. 60 min total)" value={newCombo.duration} onChange={e => setNewCombo({ ...newCombo, duration: e.target.value })} />
                            <Input placeholder="Badge (Optional)" value={newCombo.badge} onChange={e => setNewCombo({ ...newCombo, badge: e.target.value })} />
                        </div>
                        <DialogFooter>
                            <DialogClose asChild>
                                <Button onClick={handleCreate}>Create Combo</Button>
                            </DialogClose>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {combos.map((combo) => (
                    <Card key={combo.id} className="relative overflow-hidden flex flex-col">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-xl font-bold">{combo.title}</CardTitle>
                            <Button variant="ghost" size="icon" onClick={() => handleDelete(combo.id)} className="text-destructive hover:bg-destructive/10">
                                <Trash2 className="w-4 h-4" />
                            </Button>
                        </CardHeader>
                        <CardContent className="space-y-4 flex-grow">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>Original Price</Label>
                                    <Input
                                        value={combo.originalPrice}
                                        onChange={(e) => handleChange(combo.id, 'originalPrice', e.target.value)}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>Discounted Price</Label>
                                    <Input
                                        value={combo.discountedPrice}
                                        onChange={(e) => handleChange(combo.id, 'discountedPrice', e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label>Included Services</Label>
                                <ListEditor items={combo.services} onChange={v => handleListChange(combo.id, 'services', v)} />
                            </div>

                            <div className="space-y-2">
                                <Label>Keywords/Features (Pointed)</Label>
                                <ListEditor items={combo.features} onChange={v => handleListChange(combo.id, 'features', v)} placeholder="New keyword" />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>Savings Text</Label>
                                    <Input
                                        value={combo.savings}
                                        onChange={(e) => handleChange(combo.id, 'savings', e.target.value)}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>Badge (Optional)</Label>
                                    <Input
                                        value={combo.badge || ''}
                                        onChange={(e) => handleChange(combo.id, 'badge', e.target.value)}
                                        placeholder="e.g. Best Value"
                                    />
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button className="w-full" onClick={() => saveCombo(combo)}>
                                <Save className="w-4 h-4 mr-2" /> Save Changes
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default CombosManager;
