import ProfileLayout from "./layouts/ProfileLayout.jsx";
import { toast } from "react-toastify";
import { Link, router, usePage } from "@inertiajs/react";

const getProductImage = (rawImage) => {
    if (!rawImage) return "";
    if (Array.isArray(rawImage)) return rawImage[0] || "";
    if (typeof rawImage === "string") {
        try {
            const parsed = JSON.parse(rawImage);
            return Array.isArray(parsed) ? parsed[0] || "" : parsed || "";
        } catch {
            return rawImage;
        }
    }
    return "";
};

export default function WishList() {
    const { wishlist } = usePage().props;
    const items = wishlist
        ? Array.isArray(wishlist)
            ? wishlist
            : (wishlist.data ?? [])
        : [];

    const handleAddToCart = (product) => {
        if (!product?.id) return;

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

    const handleRemove = (productId) => {
        if (!productId) return;

        router.delete(`/wishlist/${productId}`, {
            preserveScroll: true,
            onSuccess: () => toast.success("Removed from wishlist"),
            onError: () => toast.error("Could not remove item"),
        });
    };

    return (
        <ProfileLayout>
            <div className="py-6 p-md-6 p-lg-10">
                <div className="mb-8">
                    <h2 className="mb-0">My Wishlist</h2>
                    <p>There are {items.length} products in this wishlist.</p>
                </div>
                <div className="table-responsive">
                    <table className="table text-nowrap">
                        <thead className="table-light">
                            <tr>
                                <th></th>
                                <th>Product</th>
                                <th>Amount</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.map((w) => {
                                const p = w.product ?? w;
                                const cat = p?.category || {};
                                const image = getProductImage(p?.image);
                                const price = p?.sale_price ?? p?.price;
                                const productHref =
                                    cat.slug && p?.slug
                                        ? `/product/${cat.slug}/${p.slug}`
                                        : `/products/${p?.id}`;

                                return (
                                    <tr key={w.id ?? p?.id}>
                                        <td className="align-middle">
                                            {image ? (
                                                <img
                                                    src={`/images/products/${image}`}
                                                    alt={p?.name || ""}
                                                    className="img-fluid icon-shape icon-xxl"
                                                />
                                            ) : null}
                                        </td>
                                        <td className="align-middle">
                                            <h5 className="fs-6 mb-0">
                                                <Link
                                                    href={productHref}
                                                    className="text-inherit"
                                                >
                                                    {p?.name}
                                                </Link>
                                            </h5>
                                        </td>
                                        <td className="align-middle">
                                            ${Number(price || 0).toFixed(2)}
                                        </td>
                                        <td className="align-middle">
                                            {Number(p?.status) === 1 ? (
                                                <span className="badge bg-light-primary text-dark-primary">
                                                    In Stock
                                                </span>
                                            ) : (
                                                <span className="badge bg-light-danger text-dark-danger">
                                                    Out of Stock
                                                </span>
                                            )}
                                        </td>
                                        <td className="align-middle">
                                            <div className="d-flex gap-2">
                                                <button
                                                    type="button"
                                                    className="btn btn-sm main-theme"
                                                    disabled={
                                                        Number(p?.status) !== 1
                                                    }
                                                    onClick={() =>
                                                        handleAddToCart(p)
                                                    }
                                                >
                                                    Add to Cart
                                                </button>
                                                <button
                                                    type="button"
                                                    className="btn btn-sm btn-outline-danger"
                                                    onClick={() =>
                                                        handleRemove(p?.id)
                                                    }
                                                >
                                                    Remove
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                            {items.length === 0 && (
                                <tr>
                                    <td
                                        colSpan="5"
                                        className="text-center text-muted py-6"
                                    >
                                        No products in wishlist.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </ProfileLayout>
    );
}
