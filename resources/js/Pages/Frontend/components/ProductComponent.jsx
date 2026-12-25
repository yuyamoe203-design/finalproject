import { Link, router, usePage } from "@inertiajs/react";
import { toast } from "react-toastify";

const getProductImage = (rawImage) => {
    if (!rawImage) return "placeholder-img.jpg";
    if (Array.isArray(rawImage)) return rawImage[0] || "placeholder-img.jpg";
    if (typeof rawImage === "string") {
        try {
            const parsed = JSON.parse(rawImage);
            return Array.isArray(parsed)
                ? parsed[0] || "placeholder-img.jpg"
                : parsed || "placeholder-img.jpg";
        } catch {
            return rawImage;
        }
    }
    return "placeholder-img.jpg";
};

export default function ProductComponent({ product }) {
    const { auth, wishlistIds } = usePage().props;

    if (!product) return null;

    const img = getProductImage(product.image);
    const cat = product.category || {
        slug: "category",
        name: product.categoryName || "",
    };

    const ids = Array.isArray(wishlistIds) ? wishlistIds : [];
    const isSaved = ids.includes(product.id);

    const onAdd = (e) => {
        e.preventDefault();
        router.post(
            "/cart",
            { product_id: product.id, quantity: 1 },
            {
                preserveScroll: true,
                onSuccess: () => toast.success("Added to cart"),
                onError: () => toast.error("Could not add to cart"),
            },
        );
    };

    const onToggleWishlist = (e) => {
        e.preventDefault();
        if (!auth?.user) {
            router.visit("/login");
            return;
        }

        router.post(
            `/wishlist/toggle/${product.id}`,
            {},
            {
                preserveScroll: true,
                onSuccess: () =>
                    toast.success(
                        isSaved ? "Removed from wishlist" : "Added to wishlist",
                    ),
                onError: () => toast.error("Could not update wishlist"),
            },
        );
    };

    return (
        <div className="col">
            <div className="card card-product h-100">
                <div className="card-body d-flex flex-column">
                    <div className="text-center position-relative">
                        {product.tag ? (
                            <div className="position-absolute top-0 start-0">
                                <span className="badge bg-danger">
                                    {product.tag}
                                </span>
                            </div>
                        ) : null}
                        <Link href={`/productdetail/${product.id}`}>
                            <img
                                src={`/images/products/${img}`}
                                alt={product.name}
                                className="mb-3 img-fluid"
                                style={{ height: 180, objectFit: "contain" }}
                            />
                        </Link>
                        <div className="card-product-action">
                            <button
                                type="button"
                                onClick={onToggleWishlist}
                                className="btn-action border-0"
                                title={
                                    isSaved
                                        ? "Remove from Wishlist"
                                        : "Add to Wishlist"
                                }
                                aria-pressed={isSaved}
                            >
                                <i
                                    className={`bi ${
                                        isSaved
                                            ? "bi-heart-fill text-danger"
                                            : "bi-heart"
                                    }`}
                                ></i>
                            </button>
                        </div>
                    </div>
                    <div className="mb-1 text-small">
                        <Link
                            href={`/category/${cat.slug}`}
                            className="text-decoration-none text-muted"
                        >
                            <small>{cat.name}</small>
                        </Link>
                    </div>
                    <h2 className="fs-6">
                        <Link
                            href={`/productdetail/${product.id}`}
                            className="text-inherit text-decoration-none"
                        >
                            {product.name}
                        </Link>
                    </h2>
                    <div className="mt-auto d-flex justify-content-between align-items-center">
                        <div>
                            {product.sale_price ? (
                                <>
                                    <span className="text-dark">
                                        ${Number(product.sale_price).toFixed(2)}
                                    </span>{" "}
                                    <span className="text-decoration-line-through text-muted">
                                        ${Number(product.price).toFixed(2)}
                                    </span>
                                </>
                            ) : (
                                <span className="text-dark">
                                    ${Number(product.price).toFixed(2)}
                                </span>
                            )}
                        </div>
                        <div>
                            <button
                                type="button"
                                onClick={onAdd}
                                className="btn main-theme btn-sm"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="16"
                                    height="16"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="feather feather-plus"
                                >
                                    <line x1="12" y1="5" x2="12" y2="19"></line>
                                    <line x1="5" y1="12" x2="19" y2="12"></line>
                                </svg>{" "}
                                Add
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
