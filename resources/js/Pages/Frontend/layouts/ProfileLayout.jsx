import { Link, usePage } from "@inertiajs/react";
import Footer from "./Footer";
import Nav from "./Nav";

export default function ProfileLayout({ children }) {
    const { url } = usePage();
    const pathname = url.split("?")[0];
    const is = (p) => pathname === p;

    return (
        <>
            <Nav />
            <section className="py-6">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-3 col-md-4 col-12 border-end d-none d-md-block">
                            <div className="pt-4 pe-lg-4">
                                <ul className="nav flex-column nav-pills nav-pills-dark">
                                    <li className="nav-item">
                                        <Link
                                            className={`nav-link ${is("/profile") ? "active" : ""}`}
                                            href="/profile/order"
                                        >
                                            <i className="feather-icon icon-shopping-bag me-2"></i>{" "}
                                            Your Orders
                                        </Link>
                                    </li>
                                    <li className="nav-item">
                                        <Link
                                            className={`nav-link ${is("/profile/wishlist") ? "active" : ""}`}
                                            href="/profile/wishlist"
                                        >
                                            <i className="feather-icon icon-heart me-2"></i>{" "}
                                            Wish Lists
                                        </Link>
                                    </li>
                                    <li className="nav-item">
                                        <Link
                                            className={`nav-link ${is("/profile/address") ? "active" : ""}`}
                                            href="/profile/useraddress"
                                        >
                                            <i className="feather-icon icon-map-pin me-2"></i>{" "}
                                            Address
                                        </Link>
                                    </li>
                                    <li className="nav-item">
                                        <hr />
                                    </li>
                                    <li className="nav-item">
                                        <Link
                                            className="nav-link w-100 text-start"
                                            href="/logout"
                                            method="post"
                                            as="button"
                                        >
                                            <i className="feather-icon icon-log-out me-2"></i>{" "}
                                            Log out
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-lg-9 col-md-8 col-12">
                            {children}
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </>
    );
}
