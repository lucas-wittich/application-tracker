import { Link } from "react-router-dom";
import type { Application } from "../../../api/types";
import { StageBadge } from "./StageBadge";
import { formatISODate } from "../../../shared/utils/date";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export function ApplicationsTable(props: { applications: Application[] }) {
    return (
        <div className="rounded-xl border bg-card">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-[220px]">Company</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead className="w-[140px]">Stage</TableHead>
                        <TableHead className="w-[140px]">Applied</TableHead>
                        <TableHead className="w-[140px]">Expires</TableHead>
                        <TableHead className="w-[90px]">URL</TableHead>
                    </TableRow>
                </TableHeader>

                <TableBody>
                    {props.applications.map((a) => (
                        <TableRow key={a.id} className="hover:bg-muted/40">
                            <TableCell className="font-medium">
                                <Link className="underline underline-offset-4" to={`/applications/${a.id}`}>
                                    {a.company}
                                </Link>
                            </TableCell>

                            <TableCell>{a.role}</TableCell>

                            <TableCell>
                                <StageBadge stage={a.current_stage} />
                            </TableCell>

                            <TableCell>{formatISODate(a.applied_date)}</TableCell>
                            <TableCell>{formatISODate(a.expires_date)}</TableCell>

                            <TableCell>
                                {a.url ? (
                                    <a className="underline underline-offset-4" href={a.url} target="_blank" rel="noreferrer">
                                        open
                                    </a>
                                ) : (
                                    <span className="text-muted-foreground">—</span>
                                )}
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}
