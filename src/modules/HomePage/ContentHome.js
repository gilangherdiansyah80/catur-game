import Button from "../../components/Elements/Button";

const ContentHome = () => {
  return (
    <main className="flex flex-col gap-y-3 w-full justify-center items-center">
      <h1 className="text-3xl font-bold text-white">Welcome to Chess App</h1>
      <section>
        <Button title="Play Game" />
      </section>
    </main>
  );
};

export default ContentHome;
