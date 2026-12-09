import { MOCK_CATEGORIES, MOCK_PRODUCTS } from "../mockData";
import Category from "./Category";
import CategoryPage from "./Category";
import HeroSlider from "./HeroSlider";
import Footer from "./layouts/Footer";
import Nav from "./layouts/Nav";
import PopularProduct from "./PopularProduct";
import ProductPage from "./ProductPage";

export default function HomePage() {
    const categories = MOCK_CATEGORIES.filter((c) => c.status);
    const products = MOCK_PRODUCTS.slice(0, 5);
    return (
        <div>
            <Nav />
            <HeroSlider />
            <Category categories={categories} />

            <PopularProduct products={products} />

            <Footer />
        </div>
    );
}
