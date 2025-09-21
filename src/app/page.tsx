export default function Home() {
  return (
    <div className="text-center">
      <img
        src="/apna-pizza.jpeg"
        alt="Pizza"
        className="mx-auto rounded-2xl shadow-lg w-full max-w-2xl"
      />
      <h2 className="mt-6 text-3xl font-bold">Welcome to Pizza Planet</h2>
      <p className="mt-2 text-slate-600">
        The best pizzas in town, baked fresh for you!
      </p>
    </div>
  );
}
