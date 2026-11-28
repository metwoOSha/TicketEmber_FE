import Link from 'next/link';
import StatusTicket from '@/components/StatusTicket/StatusTicket';

/** The 404 message. Used on its own page and inside the site layout (a movie, session or order that does not exist). */
export default function NotFoundTicket() {
    return (
        <>
            <title>Not found · Ticketember</title>
            <StatusTicket
                code="404"
                title="This seat does not exist"
                text="The page you are looking for was moved or never existed. Let us get you back to a film."
                footer="ROW ? · SEAT ?"
                action={{ label: 'Now showing', href: '/' }}
                secondary={<Link href="/my-tickets">My tickets</Link>}
            />
        </>
    );
}
