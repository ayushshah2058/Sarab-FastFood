// import items from "../data/items.js";


const Cards1 = () => {
  const items = [
  {
    name: "Classic Cheeseburger",
    items: 5,
    price: 8.99,
    img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500",
    explanation: "Juicy grilled cheesy perfection."
  },
  {
    name: "Pepperoni Pizza",
    items: 4,
    price: 12.50,
    img: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500",
    explanation: "Crispy crust loaded pepperoni."
  },
  {
    name: "Crispy Fried Chicken",
    items: 4,
    price: 9.49,
    img: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=500",
    explanation: "Golden crunchy tender chicken."
  },
  {
    name: "Loaded French Fries",
    items: 4,
    price: 5.99,
    img: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500",
    explanation: "Crispy fries topped generously."
  },
  {
    name: "Spicy Chicken Wrap",
    items: 4,
    price: 7.99,
    img: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=500",
    explanation: "Zesty warm handheld delight."
  },
  {
    name: "Crunchy Beef Tacos",
    items: 4,
    price: 6.49,
    img: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=500",
    explanation: "Crunchy shells savory filling."
  }
];


  return (
    <>
        <section className="grid grid-cols-6 gap-4 mx-20 my-16">


     {
       items.map((data )=>(
         <div className=" py-8 px-2 bg-white hover:bg-(--basil) hover:text-white rounded-3xl flex flex-col  items-center border-gray-200 border">
                <img src={data.img} alt="" className="size-20 rounded-full "/>
                <h1 className="font-bold text-lg text-center py-2">{data.name}</h1>
                <p className="font-light  text-sm">{data.items} items</p>

            </div>
            
          ))
        }
    
        </section>
    
    </>
  )
}

export default Cards1