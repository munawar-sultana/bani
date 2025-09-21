export default function Menu() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold">Our Menu</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        <PizzaCard
          name="Margherita"
          price="Rs 799"
          img="/tasty-pizza.jpeg"
        />
        <PizzaCard
          name="Pepperoni"
          price="Rs 999"
          img="https://images.unsplash.com/photo-1601924918314-8fda8e5d5d6a"
        />
        <PizzaCard
          name="Veggie Delight"
          price="Rs 899"
          img="https://images.unsplash.com/photo-1594007654729-407eedc4a9c3"
        />
      </div>
    </div>
  );
}

function PizzaCard({ name, price, img }: { name: string; price: string; img: string }) {
  return (
    <div className="rounded-xl overflow-hidden shadow hover:shadow-lg transition">
      <img src={img} alt={name} className="h-40 w-full object-cover" />
      <div className="p-4">
        <h3 className="font-semibold">{name}</h3>
        <p className="text-sm text-slate-600">{price}</p>
      </div>
    </div>
  );
}
