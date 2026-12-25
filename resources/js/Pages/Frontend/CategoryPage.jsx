import { Link, usePage } from "@inertiajs/react";
import Footer from "./layouts/Footer";
import Nav from "./layouts/Nav";
import ProductComponent from "./components/ProductComponent.jsx";

export default function CategoryPage() {
    const { props } = usePage();

    // Expecting `category` (object) and `products` (array) from Laravel/Inertia controller
    const category = props.category ?? { name: "Category", slug: "" };
    const products = Array.isArray(props.products) ? props.products : [];

    return (
        <>
            <Nav />
            <main>
                <div className="mt-4">
                    <div className="container">
                        <nav aria-label="breadcrumb">
                            <ol className="breadcrumb mb-0">
                                <li className="breadcrumb-item">
                                    <Link href="/">Home</Link>
                                </li>
                                <li
                                    className="breadcrumb-item active"
                                    aria-current="page"
                                >
                                    {category?.name}
                                </li>
                            </ol>
                        </nav>
                    </div>
                </div>
                <div className="mt-8 mb-lg-14 mb-8">
                    <div className="container">
                        <div className="card mb-6 bg-light border-0">
                            <div className="card-body p-6 p-lg-8">
                                <h1 className="mb-0 fs-2">{category?.name}</h1>
                            </div>
                        </div>
                        <div className="mb-4">
                            <p className="mb-0 text-muted">
                                <span className="text-dark fw-semibold">
                                    {products.length}
                                </span>{" "}
                                Products found
                            </p>
                        </div>
                        {products.length > 0 ? (
                            <div className="row g-4 row-cols-xl-4 row-cols-lg-3 row-cols-2 row-cols-md-2">
                                {products.map((product) => (
                                    <ProductComponent
                                        key={product.id}
                                        product={product}
                                    />
                                ))}
                            </div>
                        ) : (
                            <div className="card border-0 bg-light">
                                <div className="card-body p-6 text-center text-muted">
                                    No products found in this category.
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
