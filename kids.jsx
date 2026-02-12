import Card from "./card";
import { Link } from "react-router-dom";
import HeaderSec from "./hearder_sec";
const kidsItems = [
  {
    id: 1,
    title: "Boys Graphic T-Shirt",
    price: 399,
    image: "https://m.media-amazon.com/images/I/61vykNKCQbL._UL1500_.jpg"
  },
  {
    id: 2,
    title: "Girls Floral Frock",
    price: 699,
    image: "https://m.media-amazon.com/images/I/71h+V+wDLtL.jpg"
  },
  {
    id: 3,
    title: "Kids Cotton Shorts",
    price: 299,
    image: "https://tse2.mm.bing.net/th/id/OIP.TOHrTXo6FUsa0FnaNvwWRAHaHa?pid=Api&P=0&h=180"
  },
    {
    id: 11,
    category: "Kids",
    title: "Boys Denim Jacket",
    price: 599,
    image: "https://i5.walmartimages.com/seo/Wonder-Nation-Baby-and-Toddler-Boy-Denim-Jacket-Sizes-12M-5T_5d1e38ee-9466-4140-8ab3-5f6b8938e513.9c6105d1ea02832c2fdc96ea18efa855.jpeg"
  },
  {
    id: 12,
    category: "Kids",
    title: "Girls Pink Leggings Set",
    price: 499,
    image: "https://tse3.mm.bing.net/th/id/OIP.LxRWChCB5iP_Oyc1MAU1IwHaHa?pid=Api&P=0&h=180"
  },
  {
    id: 13,
    category: "Kids",
    title: "Cartoon Hoodie",
    price: 699,
    image: "https://tse2.mm.bing.net/th/id/OIP.T8Lce8EBMd5p7ymTo7O4eAHaID?pid=Api&P=0&h=180"
  },
  {
    id: 14,
    category: "Kids",
    title: "Boys Striped T-Shirt",
    price: 399,
    image: "https://tse1.mm.bing.net/th/id/OIP.F50dVkFWbcgyCgL6V9-ihgHaHa?pid=Api&P=0&h=180"
  },
  {
    id: 15,
    category: "Kids",
    title: "Girls Floral Dress",
    price: 699,
    image: "https://www.handrlondon.com/product_image/1673454363566%20K%20FRONT.jpg"
  },
    {
    id: 18,
    category: "Kids",
    title: "Boys Casual Sneakers",
    price: 599,
    image: "https://cdn1.bambinifashion.com/img/p/6/9/0/7/0/69070--product.jpg"
  },
];

export default function Kids() {
  return (
        <>
    <HeaderSec/>
    <div style={{display:'flex',gap:"20px",margin:"50px"}}>
      {kidsItems.map((item) => (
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