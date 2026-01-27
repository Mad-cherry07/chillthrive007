import {
    Snowflake,
    Flame,
    Wind,
    Sparkles,
    Clock,
    Check,
    ArrowRight,
    Heart,
    Brain,
    Zap,
    Shield,
    Droplets,
    Thermometer,
    Users,
    Star
} from "lucide-react";

export const iconMap: Record<string, any> = {
    Snowflake,
    Flame,
    Wind,
    Sparkles,
    Clock,
    Check,
    ArrowRight,
    Heart,
    Brain,
    Zap,
    Shield,
    Droplets,
    Thermometer,
    Users,
    Star
};

export const getIcon = (name: string) => {
    return iconMap[name] || Sparkles; // Default to Sparkles if not found
};
