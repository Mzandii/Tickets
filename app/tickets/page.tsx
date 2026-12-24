import Link from "next/link";

import type { InitialTicketsType } from "@/app/_data/tickets";
import { initialTickets } from "@/app/_data/tickets";
import { ticketPath } from "@/app/_path/path";

const Page = () => {
  return (
    <div>
      <h1> this is the tickets page</h1>
      <TicketList initialTickets={initialTickets} />
    </div>
  );
};

const TicketList = ({
  initialTickets,
}: {
  initialTickets: InitialTicketsType;
}) => {
  return (
    <ul>
      {initialTickets.map((el) => (
        <li key={el.id} className="text-lg">
          <h2>{el.title}</h2>
          <Link href={ticketPath(el.id)} className="text-sm undeline">
            View {el.id}
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default Page;
