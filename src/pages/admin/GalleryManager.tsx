import { useEffect, useState } from 'react';
import { fetchGalleryAdmin, addGalleryImage, deleteGalleryImage, uploadImage } from '../../lib/adminApi';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { useToast } from "@/hooks/use-toast";
import { Loader2, Plus, Trash2, Image as ImageIcon, Upload } from 'lucide-react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

const GalleryManager = () => {
    const [images, setImages] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const [newImage, setNewImage] = useState({
        src: '',
        alt: '',
        category: 'Relax'
    });
    const [uploading, setUploading] = useState(false);

    useEffect(() => {
        loadImages();
    }, []);

    const loadImages = async () => {
        try {
            const data = await fetchGalleryAdmin();
            setImages(data);
        } catch (error) {
            console.error(error);
            toast({ variant: 'destructive', title: "Error", description: "Failed to load gallery." });
        } finally {
            setLoading(false);
        }
    };

    const handleFileUpload = async (file: File) => {
        setUploading(true);
        try {
            const data = await uploadImage(file);
            setNewImage({ ...newImage, src: data.filePath });
            toast({ title: "Uploaded", description: "Image uploaded successfully." });
        } catch (error) {
            toast({ variant: 'destructive', title: "Upload Failed", description: "Could not upload image." });
        } finally {
            setUploading(false);
        }
    };

    const handleAddImage = async () => {
        if (!newImage.src || !newImage.alt) {
            toast({ variant: 'destructive', title: "Error", description: "Image and Description are required." });
            return;
        }
        try {
            const added = await addGalleryImage(newImage);
            setImages([added, ...images]);
            setNewImage({ src: '', alt: '', category: 'Relax' });
            setIsDialogOpen(false);
            toast({ title: "Success", description: "Image added to gallery." });
        } catch (error) {
            toast({ variant: 'destructive', title: "Error", description: "Failed to add image." });
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this image?')) return;
        try {
            await deleteGalleryImage(id);
            setImages(images.filter(img => img.id !== id));
            toast({ title: "Deleted", description: "Image removed from gallery." });
        } catch (error) {
            toast({ variant: 'destructive', title: "Error", description: "Failed to delete image." });
        }
    };

    if (loading) return <div className="flex justify-center p-8"><Loader2 className="animate-spin" /></div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold">Manage Gallery</h2>
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogTrigger asChild>
                        <Button className="bg-ocean-deep hover:bg-ocean-mid">
                            <Plus className="w-4 h-4 mr-2" /> Add Photo
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Add New Photo</DialogTitle>
                            <DialogDescription>Upload a photo or provide a URL.</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                            <div className="space-y-2">
                                <Label>Image Source</Label>
                                <div className="flex gap-2">
                                    <Input
                                        placeholder="Image URL"
                                        value={newImage.src}
                                        onChange={e => setNewImage({ ...newImage, src: e.target.value })}
                                    />
                                    <Label htmlFor="gallery-upload" className="cursor-pointer bg-secondary px-3 py-2 rounded-md hover:bg-secondary/80 flex items-center">
                                        {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                                    </Label>
                                    <Input
                                        id="gallery-upload"
                                        type="file"
                                        className="hidden"
                                        accept="image/*"
                                        onChange={(e) => e.target.files && handleFileUpload(e.target.files[0])}
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label>Description (Alt Text)</Label>
                                <Input
                                    placeholder="Brief description"
                                    value={newImage.alt}
                                    onChange={e => setNewImage({ ...newImage, alt: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Category</Label>
                                <Select
                                    value={newImage.category}
                                    onValueChange={val => setNewImage({ ...newImage, category: val })}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select Category" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Relax">Relax</SelectItem>
                                        <SelectItem value="Recovery">Recovery</SelectItem>
                                        <SelectItem value="Terapia">Terapia</SelectItem>
                                        <SelectItem value="Interior">Interior</SelectItem>
                                        <SelectItem value="Others">Others</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                        <DialogFooter>
                            <Button onClick={handleAddImage} disabled={uploading}>Add to Gallery</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {images.map((image) => (
                    <Card key={image.id} className="overflow-hidden group relative">
                        <div className="aspect-square relative">
                            <img
                                src={image.src.startsWith('http') || image.src.startsWith('/') ? image.src : `/${image.src}`}
                                alt={image.alt}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                <Button variant="destructive" size="icon" onClick={() => handleDelete(image.id)}>
                                    <Trash2 className="w-5 h-5" />
                                </Button>
                            </div>
                        </div>
                        <div className="p-3 bg-white dark:bg-zinc-900 border-t">
                            <p className="font-semibold truncate">{image.alt}</p>
                            <span className="text-xs px-2 py-1 bg-secondary rounded-full text-secondary-foreground">
                                {image.category}
                            </span>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default GalleryManager;
