import { Link, usePage } from "@inertiajs/react";
import { useEffect, useState } from "react";

export default function Nav() {
    const { props } = usePage();

    const rawCategories = props.categories ?? props.category;
    const categories = Array.isArray(rawCategories)
        ? rawCategories
        : Array.isArray(rawCategories?.data)
          ? rawCategories.data
          : [];

    const [cart, setCart] = useState(() =>
        Array.isArray(props.cartList) ? props.cartList : [],
    );
    const [search, setSearch] = useState("");
    const cartCount = cart.length;
    const wishlistCount = props.wishlistCount ?? 2;

    useEffect(() => {
        const h = (e) => {
            const nextList = e.detail?.cartList;
            setCart(Array.isArray(nextList) ? nextList : []);
        };
        window.addEventListener("cart-updated", h);
        return () => window.removeEventListener("cart-updated", h);
    }, []);

    const filtered = search.trim()
        ? categories.filter((c) =>
              c.name.toLowerCase().includes(search.toLowerCase()),
          )
        : [];

    return (
        <div>
            <div className="border-bottom pb-3">
                <nav className="navbar navbar-light py-3">
                    <div className="container">
                        <div className="row w-100 align-items-center g-3">
                            <div className="col-lg-3">
                                <Link
                                    className="navbar-brand d-flex align-items-center gap-2"
                                    href="/"
                                >
                                    <img
                                        src="/images/yha_logo.png"
                                        style={{ width: 48 }}
                                        alt="YHA"
                                    />
                                    <span className="fw-bold">
                                        YHA Online-Shop
                                    </span>
                                </Link>
                            </div>
                            <div className="col-lg-5 position-relative">
                                <input
                                    className="form-control"
                                    placeholder="Search for products"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />
                                {search && (
                                    <div
                                        className="list-group position-absolute w-100 shadow"
                                        style={{ zIndex: 50 }}
                                    >
                                        {filtered.length ? (
                                            filtered.map((c, idx) => (
                                                <Link
                                                    key={c.id ?? c.slug ?? idx}
                                                    href={`/category/${c.slug}`}
                                                    className="list-group-item list-group-item-action"
                                                    onClick={() =>
                                                        setSearch("")
                                                    }
                                                >
                                                    {c.name}
                                                </Link>
                                            ))
                                        ) : (
                                            <div className="list-group-item text-muted">
                                                No results
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                            <div className="col-lg-4 text-end">
                                <div className="d-inline-flex align-items-center gap-3">
                                    <Link
                                        href="/profile/wishlist"
                                        className="text-muted position-relative"
                                    >
                                        <i className="bi bi-heart fs-5"></i>
                                        <span className="position-absolute top-0 inset-inline-start: calc(var(--spacing) * 100) translate-middle badge rounded-pill main-theme">
                                            {wishlistCount}
                                        </span>
                                    </Link>
                                    <Link href="/login" className="text-muted">
                                        <i className="bi bi-person fs-5"></i>
                                    </Link>
                                    <Link
                                        href="/checkout"
                                        className="text-muted position-relative"
                                    >
                                        <i className="bi bi-bag fs-5"></i>
                                        {cartCount > 0 && (
                                            <span className="position-absolute top-0 inset-inline-start: calc(var(--spacing) * 100) translate-middle badge rounded-pill main-theme">
                                                {cartCount}
                                            </span>
                                        )}
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </nav>
                <nav className="navbar navbar-expand-lg navbar-light py-0">
                    <div className="container">
                        <div className="dropdown me-3">
                            <button
                                className="btn main-theme d-flex align-items-center"
                                type="button"
                                data-bs-toggle="dropdown"
                            >
                                <i className="bi bi-grid me-2"></i> Shop by
                                Category{" "}
                                <i className="bi bi-chevron-down ms-2 small"></i>
                            </button>
                            <ul
                                className="dropdown-menu"
                                style={{
                                    minWidth: 240,
                                    maxHeight: 400,
                                    overflowY: "auto",
                                }}
                            >
                                <li>
                                    <h6 className="dropdown-header">
                                        Categories
                                    </h6>
                                </li>
                                {categories.length ? (
                                    categories.map((c, idx) => (
                                        <li key={c.id ?? c.slug ?? idx}>
                                            <Link
                                                className="dropdown-item"
                                                href={`/categorypage/${c.slug}`}
                                            >
                                                <i className="bi bi-tag me-2 text-muted"></i>
                                                {c.name}
                                            </Link>
                                        </li>
                                    ))
                                ) : (
                                    <li>
                                        <span className="dropdown-item-text text-muted small">
                                            No categories
                                        </span>
                                    </li>
                                )}
                            </ul>
                        </div>
                        <ul className="navbar-nav flex-row gap-3">
                            <li className="nav-item">
                                <Link className="nav-link" href="/">
                                    Home
                                </Link>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#!">
                                    Pages
                                </a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#!">
                                    About
                                </a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#!">
                                    Contact Us
                                </a>
                            </li>
                            <li className="nav-item">
                                <Link
                                    className="nav-link"
                                    href="/admin/dashboard"
                                >
                                    Dashboard
                                </Link>
                            </li>
                        </ul>
                    </div>
                </nav>
            </div>
        </div>
    );
}
