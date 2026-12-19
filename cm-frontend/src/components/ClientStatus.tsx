interface ClientStatusProps {
    loading: boolean;
    error: string | null;
    empty?: boolean;
    emptyMessage?: string;
    children: React.ReactNode;
}

export function ClientStatus ({
    loading,
    error,
    empty = false,
    emptyMessage = "Nothing here yet",
    children
} : ClientStatusProps) {

    if (loading) {
        return <div className="status-box">Loading ...</div>;
    }

    if (error) {
        return <div className="status-box status-error">{ error }</div>;
    }

    if (empty) {
        return <div className="status-box">{ emptyMessage }</div>;
    }

    return <>{ children }</>

}