import { Suspense } from "react";

interface ticketPageProps {
  params: { ticketId: string };
}

const Page = async ({ params }: ticketPageProps) => {
  return (
    <Suspense fallback="..loading">
      <Details params={params} />
    </Suspense>
  );
};
const Details = async ({ params }: ticketPageProps) => {
  const { ticketId } = await params;
  return <h1> this is the tickets page {ticketId} </h1>;
};

export default Page;
