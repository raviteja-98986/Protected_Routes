import { Link } from "react-router-dom";
import Card from "./card";
import HeaderSec from "./hearder_sec";

const menItems = [
  {
    id: 1,
    title: "Classic White Shirt",
    price: 799,
    image:
      "https://tse4.mm.bing.net/th/id/OIP.YTQAhyM_BpmzmUGhtEzaFgHaJC?pid=Api&P=0&h=180",
  },
  {
    id: 2,
    title: "Blue Slim Fit Jeans",
    price: 1199,
    image:
      "https://tse3.mm.bing.net/th/id/OIP.z33uckB8XYL0HYid3iqYrwHaJ4?pid=Api&P=0&h=180",
  },
  {
    id: 3,
    title: "Casual Cotton T-Shirt",
    price: 499,
    image:
      "https://tse1.mm.bing.net/th/id/OIP.SYmt7cnc7aeAjQwOyMWkWQHaJ4?pid=Api&P=0&h=180",
  },
    {
    id: 1,
    category: "Men",
    title: "Black Leather Jacket",
    price: 3499,
    image: "https://tse2.mm.bing.net/th/id/OIP.4L1OtJOiagUNrm6NEaaZAAHaHa?pid=Api&P=0&h=180"
  },
  {
    id: 2,
    category: "Men",
    title: "Grey Hoodie Sweatshirt",
    price: 1499,
    image: "https://pngimg.com/d/hoodie_PNG6.png"
  },
  {
    id: 3,
    category: "Men",
    title: "Navy Blue Chinos",
    price: 1299,
    image: "https://i5.walmartimages.com/asr/cadfae30-f21e-4df1-a3ca-b787cb8f0bb6_1.0c9fd1fdf2d1c0c8506af840f56ff0ff.jpeg"
  },
  {
    id: 4,
    category: "Men",
    title: "White Polo T-Shirt",
    price: 799,
    image: "https://static.vecteezy.com/system/resources/previews/008/587/021/non_2x/man-in-white-polo-t-shirt-mockup-design-template-png.png"
  },
  {
    id: 5,
    category: "Men",
    title: "Brown Casual Loafers",
    price: 1999,
    image: "https://kxadmin.metroshoes.com/product/71-8609-12-40/1200/71-8609H12.jpg"
  },
    {
    id: 16,
    category: "Men",
    title: "Blue Formal Suit",
    price: 4999,
    image: "https://tse3.mm.bing.net/th/id/OIP.Z1F2fD1Lb9HlNttJYJ6QDQHaHa?pid=Api&P=0&h=180"
  },
    {
    id: 19,
    category: "Men",
    title: "Black Formal Shoes",
    price: 1999,
    image: "https://thumbs.dreamstime.com/b/pair-black-dress-shoes-white-background-ai-pair-black-dress-shoes-white-background-331541373.jpg"
  },
];

export default function Men() {
  return (
    <>
    <HeaderSec/>
    

      <div style={{ display: "flex", gap: "20px", marginTop: "60px" }}>
        {menItems.map((item) => (
          <Card
            key={item.id}
            img={item.image}
            title={item.title}
            price={item.price}
          />
        ))}
      </div>
    </>
  );
}
