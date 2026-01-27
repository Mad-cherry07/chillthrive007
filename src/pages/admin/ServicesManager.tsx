import { useEffect, useState } from 'react';
import { fetchServices, fetchCombos } from '../../lib/api'; // Reuse public fetch for initial load
import { updateService, uploadImage } from '../../lib/adminApi';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useToast } from "@/hooks/use-toast"
import { Loader2, Upload, Save, Trash2, Plus, Sparkles } from 'lucide-react';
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
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { deleteService, createService } from '../../lib/adminApi';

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

const ServicesManager = () => {
    const [services, setServices] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();

    useEffect(() => {
        loadServices();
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

    const loadServices = async () => {
        try {
            const data = await fetchServices();
            // Parse features
            const parsedData = data.map((s: any) => ({
                ...s,
                features: parseList(s.features)
            }));
            setServices(parsedData);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handlePriceChange = (serviceId: string, pricingIndex: number, field: string, value: any) => {
        setServices(services.map(s => {
            if (s.id === serviceId) {
                const newPricing = [...s.pricing];
                newPricing[pricingIndex] = { ...newPricing[pricingIndex], [field]: value };
                return { ...s, pricing: newPricing };
            }
            return s;
        }));
    };

    const addPriceOption = (serviceId: string) => {
        setServices(services.map(s => {
            if (s.id === serviceId) {
                return { ...s, pricing: [...s.pricing, { duration: '', price: '', originalPrice: '', popular: false }] };
            }
            return s;
        }));
    };

    const removePriceOption = (serviceId: string, index: number) => {
        setServices(services.map(s => {
            if (s.id === serviceId) {
                const newPricing = s.pricing.filter((_: any, i: number) => i !== index);
                return { ...s, pricing: newPricing };
            }
            return s;
        }));
    };

    const handleFeatureChange = (serviceId: string, features: string[]) => {
        setServices(services.map(s => s.id === serviceId ? { ...s, features } : s));
    };

    const handleImageUpload = async (serviceId: string, file: File) => {
        try {
            const data = await uploadImage(file);
            const updatedService = services.find(s => s.id === serviceId);
            if (updatedService) {
                const newServiceData = { ...updatedService, image: data.filePath };

                // Update local state
                setServices(services.map(s => s.id === serviceId ? newServiceData : s));

                // Auto-save to backend
                await updateService(serviceId, newServiceData);

                toast({
                    title: "Image Uploaded & Saved",
                    description: "The service image has been updated successfully.",
                });
            }
        } catch (error) {
            toast({
                variant: 'destructive',
                title: "Upload Failed",
                description: "Could not upload image.",
            });
        }
    };

    const saveService = async (service: any) => {
        try {
            await updateService(service.id, service);
            toast({
                title: "Service Updated",
                description: "Changes saved successfully.",
            });
        } catch (error) {
            toast({
                variant: 'destructive',
                title: "Error",
                description: "Failed to save changes.",
            });
        }
    };

    const handleDeleteService = async (id: string) => {
        if (!confirm('Are you sure you want to delete this service?')) return;
        try {
            await deleteService(id);
            setServices(services.filter(s => s.id !== id));
            toast({ title: "Deleted", description: "Service removed successfully." });
        } catch (error) {
            toast({ variant: 'destructive', title: "Delete Failed", description: "Error removing service." });
        }
    };

    const [newService, setNewService] = useState({
        id: '',
        title: '',
        subtitle: '',
        description: '',
        longDescription: '',
        image: '',
        icon: 'Sparkles',
        color: 'from-ocean-deep to-ocean-mid',
        iconBg: 'bg-ocean-deep/20',
        iconColor: 'text-ocean-deep',
        accentColor: 'ocean-deep',
        pricing: [{ duration: '30 min', price: '₹999', originalPrice: '', popular: false }],
        benefits: [{ icon: 'Check', text: 'Premium treatment' }],
        features: ['']
    });

    const handleCreateService = async () => {
        if (!newService.title || !newService.id) {
            toast({ variant: 'destructive', title: "Error", description: "ID and Title are required." });
            return;
        }
        try {
            const created = await createService(newService);
            const parsed = {
                ...created,
                features: parseList(created.features)
            };
            setServices([parsed, ...services]);
            toast({ title: "Success", description: "Service created successfully." });
        } catch (error: any) {
            console.error('Service Creation Error:', error);
            const isDuplicate = error.message?.includes('Unique constraint') || error.details?.includes('Unique constraint');
            toast({
                variant: 'destructive',
                title: "Failed",
                description: isDuplicate
                    ? "Service ID already exists. Please use a unique ID."
                    : `Error: ${error.message}${error.details ? ` - ${error.details}` : ''}`
            });
        }
    };

    if (loading) return <div className="flex justify-center p-8"><Loader2 className="animate-spin" /></div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold">Manage Services</h2>
                <Dialog>
                    <DialogTrigger asChild>
                        <Button className="bg-ocean-deep hover:bg-ocean-mid">
                            <Plus className="w-4 h-4 mr-2" /> Add New Service
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                        <DialogHeader>
                            <DialogTitle>Create New Service</DialogTitle>
                            <DialogDescription>Fill in the details to add a new therapy service.</DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>Service ID (unique)</Label>
                                    <Input placeholder="e.g. cold-plunge" value={newService.id} onChange={e => setNewService({ ...newService, id: e.target.value })} />
                                </div>
                                <div className="space-y-2">
                                    <Label>Title</Label>
                                    <Input placeholder="e.g. Cold Plunge" value={newService.title} onChange={e => setNewService({ ...newService, title: e.target.value })} />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label>Subtitle</Label>
                                <Input placeholder="Short catchphrase" value={newService.subtitle} onChange={e => setNewService({ ...newService, subtitle: e.target.value })} />
                            </div>

                            {/* ... Icon Select (omitted, standard text inputs for Icon/Color/etc can be added back if needed or user can rely on defaults/editing later) ... */}
                            {/* Actually I should keep the icon select to match original */}
                            <div className="space-y-2">
                                <Label>Icon Name (Lucide)</Label>
                                <Select value={newService.icon} onValueChange={val => setNewService({ ...newService, icon: val })}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select Icon" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Snowflake">Snowflake</SelectItem>
                                        <SelectItem value="Flame">Flame</SelectItem>
                                        <SelectItem value="Wind">Wind</SelectItem>
                                        <SelectItem value="Sparkles">Sparkles</SelectItem>
                                        <SelectItem value="Zap">Zap</SelectItem>
                                        <SelectItem value="Brain">Brain</SelectItem>
                                        <SelectItem value="Heart">Heart</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <Label>Description</Label>
                                <Input value={newService.description} onChange={e => setNewService({ ...newService, description: e.target.value })} />
                            </div>
                            <div className="space-y-2">
                                <Label>Image URL</Label>
                                <Input placeholder="Unsplash URL or local path" value={newService.image} onChange={e => setNewService({ ...newService, image: e.target.value })} />
                            </div>

                            <div className="space-y-2">
                                <Label>Pointed Keywords (Features)</Label>
                                <ListEditor items={newService.features} onChange={v => setNewService({ ...newService, features: v })} placeholder="e.g. Deep skin detoxification" />
                            </div>

                            <div className="bg-secondary/20 p-4 rounded-lg space-y-3">
                                <div className="flex justify-between items-center">
                                    <h4 className="font-bold text-sm">Pricing Options</h4>
                                    <Button type="button" variant="outline" size="sm" onClick={() => {
                                        setNewService({ ...newService, pricing: [...newService.pricing, { duration: '', price: '', originalPrice: '', popular: false }] });
                                    }}>
                                        <Plus className="w-3 h-3 mr-1" /> Add Option
                                    </Button>
                                </div>
                                {newService.pricing.map((price, idx) => (
                                    <div key={idx} className="grid grid-cols-2 gap-2 border-b pb-2 last:border-0 relative">
                                        <Input placeholder="Duration" value={price.duration} onChange={e => {
                                            const p = [...newService.pricing];
                                            p[idx].duration = e.target.value;
                                            setNewService({ ...newService, pricing: p });
                                        }} />
                                        <div className="flex gap-2">
                                            <Input placeholder="Price" value={price.price} onChange={e => {
                                                const p = [...newService.pricing];
                                                p[idx].price = e.target.value;
                                                setNewService({ ...newService, pricing: p });
                                            }} />
                                            {idx > 0 && (
                                                <Button type="button" variant="ghost" size="icon" className="h-10 w-10 text-destructive" onClick={() => {
                                                    const p = newService.pricing.filter((_, i) => i !== idx);
                                                    setNewService({ ...newService, pricing: p });
                                                }}>
                                                    <Trash2 className="w-4 h-4" />
                                                </Button>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <DialogFooter>
                            <DialogClose asChild>
                                <Button onClick={handleCreateService}>Create Service</Button>
                            </DialogClose>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>
            {services.map((service) => (
                <Card key={service.id} className="overflow-hidden">
                    <div className="md:flex">
                        <div className="md:w-1/3 h-48 md:h-auto relative">
                            <img
                                src={service.image?.startsWith('http') ? service.image : (service.image || '/placeholder.jpg')}
                                alt={service.title}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                                <Label htmlFor={`upload-${service.id}`} className="cursor-pointer bg-white text-black px-4 py-2 rounded-lg flex items-center gap-2">
                                    <Upload className="w-4 h-4" /> Change Photo
                                </Label>
                                <Input
                                    id={`upload-${service.id}`}
                                    type="file"
                                    className="hidden"
                                    accept="image/*"
                                    onChange={(e) => e.target.files && handleImageUpload(service.id, e.target.files[0])}
                                />
                            </div>
                        </div>
                        <div className="p-6 md:w-2/3 space-y-4">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="text-xl font-bold">{service.title}</h3>
                                    <p className="text-sm text-gray-500">{service.subtitle}</p>
                                </div>
                                <div className="flex gap-2">
                                    <Button variant="outline" size="icon" onClick={() => handleDeleteService(service.id)} className="text-destructive border-destructive hover:bg-destructive/10">
                                        <Trash2 className="w-4 h-4" />
                                    </Button>
                                    <Button onClick={() => saveService(service)}>
                                        <Save className="w-4 h-4 mr-1" /> Save
                                    </Button>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label className="text-sm font-semibold">Description</Label>
                                <Input value={service.description} onChange={(e) => setServices(services.map(s => s.id === service.id ? { ...s, description: e.target.value } : s))} />
                            </div>

                            <div className="space-y-2">
                                <Label className="text-sm font-semibold">Pointed Keywords (Features)</Label>
                                <ListEditor items={service.features} onChange={v => handleFeatureChange(service.id, v)} placeholder="Add keyword" />
                            </div>

                            <div>
                                <h4 className="font-semibold mb-2">Pricing</h4>
                                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                                    {service.pricing.map((p: any, idx: number) => (
                                        <div key={idx} className="border p-4 rounded-lg space-y-3 bg-secondary/30 relative group">
                                            <div className="flex justify-between items-center">
                                                <span className="text-xs font-bold uppercase text-muted-foreground">Option {idx + 1}</span>
                                                <div className="flex gap-2">
                                                    {p.popular && <span className="bg-accent text-white text-[10px] px-2 py-0.5 rounded-full">Popular</span>}
                                                    <Button variant="ghost" size="icon" className="h-6 w-6 text-destructive opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => removePriceOption(service.id, idx)}>
                                                        <Trash2 className="w-3 h-3" />
                                                    </Button>
                                                </div>
                                            </div>
                                            <div className="space-y-1">
                                                <Label className="text-xs">Duration</Label>
                                                <Input
                                                    className="h-8"
                                                    value={p.duration}
                                                    onChange={(e) => handlePriceChange(service.id, idx, 'duration', e.target.value)}
                                                />
                                            </div>
                                            <div className="grid grid-cols-2 gap-2">
                                                <div className="space-y-1">
                                                    <Label className="text-xs text-ocean-deep font-bold">Current Price</Label>
                                                    <Input
                                                        className="h-8 font-bold"
                                                        value={p.price}
                                                        onChange={(e) => handlePriceChange(service.id, idx, 'price', e.target.value)}
                                                    />
                                                </div>
                                                <div className="space-y-1">
                                                    <Label className="text-xs opacity-70">Original Price</Label>
                                                    <Input
                                                        className="h-8"
                                                        value={p.originalPrice || ''}
                                                        placeholder="e.g. ₹1,499"
                                                        onChange={(e) => handlePriceChange(service.id, idx, 'originalPrice', e.target.value)}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                    <Button variant="outline" className="h-full min-h-[100px] border-dashed" onClick={() => addPriceOption(service.id)}>
                                        <Plus className="w-4 h-4 mr-2" /> Add Price Option
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </Card>
            ))}
        </div>
    );
};

export default ServicesManager;
