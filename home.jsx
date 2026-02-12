import HeaderSec from "./hearder_sec";
import Men from "./men";
import Card from "./card";

const allItems = [
  // --- MEN ---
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

  // --- WOMEN ---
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

  // --- KIDS ---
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

  // --- EXTRA MIXED ITEMS ---
  {
    id: 16,
    category: "Men",
    title: "Blue Formal Suit",
    price: 4999,
    image: "https://tse3.mm.bing.net/th/id/OIP.Z1F2fD1Lb9HlNttJYJ6QDQHaHa?pid=Api&P=0&h=180"
  },
  {
    id: 17,
    category: "Women",
    title: "White Summer Sandals",
    price: 899,
    image: "https://i.etsystatic.com/18004768/r/il/4bc16e/3134063474/il_fullxfull.3134063474_944d.jpg"
  },
  {
    id: 18,
    category: "Kids",
    title: "Boys Casual Sneakers",
    price: 599,
    image: "https://cdn1.bambinifashion.com/img/p/6/9/0/7/0/69070--product.jpg"
  },
  {
    id: 19,
    category: "Men",
    title: "Black Formal Shoes",
    price: 1999,
    image: "https://thumbs.dreamstime.com/b/pair-black-dress-shoes-white-background-ai-pair-black-dress-shoes-white-background-331541373.jpg"
  },
  {
    id: 20,
    category: "Women",
    title: "Green Printed Blouse",
    price: 1099,
    image: "https://tse3.mm.bing.net/th/id/OIP.q_1mGzxpj-XsooAuIYgmmgHaLH?pid=Api&P=0&h=180"
  }
];




export default function Home() {
  return (
    <>
      <HeaderSec />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(5, 1fr)", // 5 cards per row
          gap: "20px",
          marginTop: "60px",
          padding: "0 20px"
        }}>
        {allItems.map((item) => (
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
