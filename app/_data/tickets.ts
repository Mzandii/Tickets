import { z } from "zod";

export const ticketSchema = z.object({
  id: z.number(),
  title: z.string(),
  content: z.string(),
  status: z.enum(["OPEN", "DONE"]),
});

const initialTicketsSchema = z.array(ticketSchema);

export type InitialTicketsType = z.infer<typeof initialTicketsSchema>;

export const initialTickets: InitialTicketsType = initialTicketsSchema.parse([
  {
    id: 1,
    title: "first tickets",
    content: "this is the first one",
    status: "DONE",
  },
  {
    id: 2,
    title: "second tickets",
    content: "this is the second one",
    status: "DONE",
  },
  {
    id: 3,
    title: "third tickets",
    content: "this is the third one",
    status: "OPEN",
  },
  {
    id: 4,
    title: "fourth tickets",
    content: "this is the fourth one",
    status: "OPEN",
  },
]);
