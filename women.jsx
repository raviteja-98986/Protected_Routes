import Card from "./card";
import { Link } from "react-router-dom";
import HeaderSec from "./hearder_sec";
const womenItems = [
  {
    id: 1,
    title: "Elegant Black Maxi Dress",
    price: 1499,
    image: "https://i.pinimg.com/originals/64/88/8a/64888aa1858037053b96ff499e25026f.jpg"
  },
  {
    id: 2,
    title: "Trendy Kurti Set",
    price: 999,
    image: "http://www.ethnicset.in/cdn/shop/files/s-jb639-jaipuri-bunaai-original-imag55pz5hhprsjg.jpg?v=1703944465"
  },
  {
    id: 3,
    title: "Blue Denim Jacket",
    price: 1299,
    image: "https://hips.hearstapps.com/vader-prod.s3.amazonaws.com/1521154524-gap-denim-icon-jacket-1521154509.jpg?crop=1xw:1xh;center,top"
  },
    {
    id: 6,
    category: "Women",
    title: "Red Evening Gown",
    price: 3999,
    image: "https://img.freepik.com/premium-photo/elegant-vneck-sleeveless-maxi-dress-evening-gown-white-background_1204564-100540.jpg"
  },
  {
    id: 7,
    category: "Women",
    title: "Yellow Summer Top",
    price: 799,
    image: "https://img.freepik.com/premium-photo/woman-wearing-yellow-t-shirt-with-yellow-top-white-background_873925-155186.jpg"
  },
  {
    id: 8,
    category: "Women",
    title: "white Leather Handbag",
    price: 2499,
    image: "https://thumbs.dreamstime.com/z/leather-handbag-isolated-white-background-lady-s-bag-stock-photo-118028560.jpg"
  },
  {
    id: 9,
    category: "Women",
    title: "Blue Denim Skirt",
    price: 1199,
    image: "https://thumbs.dreamstime.com/b/women-s-denim-skirt-isolated-white-background-35416194.jpg"
  },
  {
    id: 10,
    category: "Women",
    title: "Pink Casual Sneakers",
    price: 1499,
    image: "https://tse1.mm.bing.net/th/id/OIP.EUAchbt18B_P5e5hHx2N2QHaHa?pid=Api&P=0&h=180"
  },
    {
    id: 20,
    category: "Women",
    title: "Green Printed Blouse",
    price: 1099,
    image: "https://tse3.mm.bing.net/th/id/OIP.q_1mGzxpj-XsooAuIYgmmgHaLH?pid=Api&P=0&h=180"
  },
    {
    id: 17,
    category: "Women",
    title: "White Summer Sandals",
    price: 899,
    image: "https://i.etsystatic.com/18004768/r/il/4bc16e/3134063474/il_fullxfull.3134063474_944d.jpg"
  },
];

export default function Women() {
  return (
        <>
    <HeaderSec/>
    <div style={{display:'flex',gap:"20px",margin:"50px"}}>

      {womenItems.map((item) => (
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