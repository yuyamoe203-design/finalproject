import { usePage } from "@inertiajs/react";
import { MOCK_CATEGORIES, MOCK_PRODUCTS } from "../mockData";
import Category from "./Category";
import CategoryPage from "./Category";
import HeroSlider from "./HeroSlider";
import Footer from "./layouts/Footer";
import Nav from "./layouts/Nav";
import PopularProduct from "./PopularProduct";
import ProductPage from "./ProductPage";

export default function HomePage() {
    const { product, category } = usePage();
    return (
        <div>
            <Nav />
            <HeroSlider />
            <Category category={category} />

            <PopularProduct product={product} />

            <Footer />
        </div>
    );
}
