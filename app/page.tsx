import Link from "next/link";

const Hompage = () => {
  return (
    <>
      <h1 className="text-6xl">Home page one </h1>;
      <Link href="/tickets" className="undeline text-6xl">
        go to the tickets
      </Link>
    </>
  );
};

export default Hompage;
