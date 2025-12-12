import { useParams, Link } from "react-router-dom";

export function ApplicationDetailPage() {
    const { id } = useParams<{ id: string }>();

    return (
        <div>
            <div style={{ marginBottom: 12 }}>
                <Link to="/">← Back</Link>
            </div>
            <div>Application detail for id = {id} (next: details + stage + history + notes)</div>
        </div>
    );
}
