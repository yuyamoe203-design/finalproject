import { Link, router, usePage } from "@inertiajs/react";
import ProfileLayout from "./layouts/ProfileLayout.jsx";
import { toast } from "react-toastify";

export default function UserAddress() {
    const { addresses, auth } = usePage().props;
    const user = auth?.user || {};
    const list = addresses
        ? Array.isArray(addresses)
            ? addresses
            : (addresses.data ?? [])
        : [];

    const makeDefault = (id) => {
        router.patch(
            `/profile/address/${id}/default`,
            {},
            {
                preserveScroll: true,
                onSuccess: () => toast.success("Default address updated"),
                onError: () => toast.error("Failed to update default address"),
            },
        );
    };

    const handleDelete = (id) => {
        if (!confirm("Are you sure you want to delete this address?")) return;

        router.delete(`/profile/address/${id}`, {
            preserveScroll: true,
            onSuccess: () => toast.success("Address deleted"),
            onError: () => toast.error("Failed to delete address"),
        });
    };

    const fullName =
        user.name || `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim();

    return (
        <ProfileLayout>
            <div className="py-6 p-md-6 p-lg-10">
                <div className="mb-6 d-flex justify-content-between">
                    <h2 className="mb-0">Address</h2>
                    <Link
                        href="/profile/address/create"
                        className="btn btn-outline-primary btn-sm"
                    >
                        Add a new address
                    </Link>
                </div>

                <div className="row">
                    {list.length > 0 ? (
                        list.map((addr) => (
                            <div
                                key={addr.id}
                                className="mb-4 col-xl-5 col-lg-6 col-xxl-4 col-12"
                            >
                                <div className="p-6 card card-body h-100">
                                    <div className="mb-4 form-check">
                                        <input
                                            className="form-check-input"
                                            type="radio"
                                            name="defaddr"
                                            id={`addr-${addr.id}`}
                                            checked={!!addr.is_default}
                                            onChange={() =>
                                                !addr.is_default &&
                                                makeDefault(addr.id)
                                            }
                                        />
                                        <label
                                            htmlFor={`addr-${addr.id}`}
                                            className="form-check-label text-dark text-capitalize"
                                        >
                                            {addr.type || "Address"}
                                        </label>
                                    </div>
                                    <address>
                                        <strong>{fullName}</strong>
                                        <br />
                                        {addr.address},<br />
                                        {addr.district}, {addr.city},{" "}
                                        {addr.country}
                                    </address>
                                    {!addr.is_default && (
                                        <button
                                            type="button"
                                            onClick={() => makeDefault(addr.id)}
                                            className="btn btn-outline-danger btn-sm col-8"
                                        >
                                            Make Default address
                                        </button>
                                    )}
                                    <div className="mt-4">
                                        <Link
                                            href={`/profile/address/${addr.id}/edit`}
                                            className="text-inherit me-3"
                                        >
                                            Edit
                                        </Link>
                                        <button
                                            type="button"
                                            className="btn btn-link text-danger p-0 text-decoration-none"
                                            onClick={() =>
                                                handleDelete(addr.id)
                                            }
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="col-12">
                            <div className="card card-body text-center text-muted py-6">
                                No addresses saved yet.
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </ProfileLayout>
    );
}
