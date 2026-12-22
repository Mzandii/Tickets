import { Suspense } from "react";

import { initialTickets } from "@/app/_data/tickets";

interface TicketPageProps {
  params: Promise<{ ticketId: string }>;
}

const Page = async ({ params }: TicketPageProps) => {
  return (
    <Suspense fallback="loading...">
      <Details params={params} />
    </Suspense>
  );
};

const Details = async ({ params }: TicketPageProps) => {
  const { ticketId } = await params;

  const ticket = initialTickets.find((t) => t.id === Number(ticketId));

  if (!ticket) {
    return <h1>Ticket not found</h1>;
  }

  return (
    <div>
      <h1>Ticket {ticketId}</h1>
      <h2>{ticket.title}</h2>
      <p className="text-sm">{ticket.content}</p>
      <p className="text-sm">{ticket.status}</p>
    </div>
  );
};

export default Page;
