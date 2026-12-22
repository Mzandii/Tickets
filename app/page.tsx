import Link from "next/link";

const Hompage = () => {
  return (
    <>
      <h1 className="text-3xl">Home page one </h1>;
      <Link href="/tickets">go to the tickets</Link>
    </>
  );
};

export default Hompage;
