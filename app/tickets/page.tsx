import Link from "next/link";

import type { InitialTicketsType } from "../_data/tickets";
import { initialTickets } from "../_data/tickets";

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
          <Link href={`tickets/${el.id}`} className="text-sm undeline">
            View {el.id}
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default Page;
