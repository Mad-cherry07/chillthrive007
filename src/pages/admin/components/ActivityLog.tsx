
import { useEffect, useState } from "react";
import { fetchActivityLogs } from "@/lib/adminApi";
import { format } from "date-fns";
import { Loader2, User, Activity } from "lucide-react";

const ActivityLog = () => {
    const [logs, setLogs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadLogs();
    }, []);

    const loadLogs = async () => {
        try {
            const data = await fetchActivityLogs();
            setLogs(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex h-[50vh] items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Activity Log</h2>
                    <p className="text-muted-foreground">Monitor admin actions and changes.</p>
                </div>
            </div>

            <div className="rounded-md border bg-white dark:bg-zinc-900">
                <div className="relative w-full overflow-auto">
                    <table className="w-full caption-bottom text-sm">
                        <thead className="[&_tr]:border-b">
                            <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Admin</th>
                                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Action</th>
                                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Details</th>
                                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Time</th>
                            </tr>
                        </thead>
                        <tbody className="[&_tr:last-child]:border-0">
                            {logs.map((log) => (
                                <tr key={log.id} className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                    <td className="p-4 align-middle font-medium">
                                        <div className="flex items-center gap-2">
                                            <User className="h-4 w-4 text-muted-foreground" />
                                            {log.adminName || 'Unknown'}
                                        </div>
                                    </td>
                                    <td className="p-4 align-middle">
                                        <div className="flex items-center gap-2">
                                            <Activity className="h-4 w-4 text-blue-500" />
                                            {log.action}
                                        </div>
                                    </td>
                                    <td className="p-4 align-middle text-muted-foreground max-w-md truncate" title={log.details}>
                                        {log.details || '-'}
                                    </td>
                                    <td className="p-4 align-middle text-muted-foreground">
                                        {format(new Date(log.createdAt), "MMM d, yyyy HH:mm")}
                                    </td>
                                </tr>
                            ))}
                            {logs.length === 0 && (
                                <tr>
                                    <td colSpan={4} className="p-8 text-center text-muted-foreground">
                                        No activity recorded yet.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ActivityLog;
