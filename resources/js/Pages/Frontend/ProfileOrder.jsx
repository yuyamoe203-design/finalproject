import { usePage } from "@inertiajs/react";
import ProfileLayout from "./layouts/ProfileLayout.jsx";

const getFirstProductImage = (rawImage) => {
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

const getStatusBadge = (status) => {
    if (status === "canceled" || status === "failed") return "bg-danger";
    if (status === "shipped") return "bg-info";
    if (status === "delivered") return "bg-success";
    return "bg-warning";
};

export default function ProfileOrders() {
    const { orders } = usePage().props;
    const rows = orders
        ? Array.isArray(orders)
            ? orders
            : (orders.data ?? [])
        : [];

    return (
        <ProfileLayout>
            <div className="py-6 p-md-6 p-lg-10">
                <h2 className="mb-6">Your Orders</h2>
                <div className="table-responsive-xxl border-0">
                    <table className="table mb-0 text-nowrap table-centered">
                        <thead className="bg-light">
                            <tr>
                                <th>&nbsp;</th>
                                <th>Product</th>
                                <th>Invoice ID</th>
                                <th>Date</th>
                                <th>Items</th>
                                <th>Order Status</th>
                                <th>Amount</th>
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map((order) => {
                                const items = order.invoice_orders || [];
                                const first = items[0];
                                const image = getFirstProductImage(
                                    first?.product?.image,
                                );
                                const name = first?.product?.name || "Product";
                                const count = items.length;
                                const status = order.order_status || "pending";
                                const badge = getStatusBadge(status);

                                return (
                                    <tr key={order.id}>
                                        <td className="align-middle border-top-0 w-0">
                                            {image ? (
                                                <img
                                                    src={`/images/products/${image}`}
                                                    alt={name}
                                                    className="icon-shape icon-xl"
                                                />
                                            ) : null}
                                        </td>
                                        <td className="align-middle border-top-0">
                                            <h6 className="mb-0">{name}</h6>
                                        </td>
                                        <td className="align-middle border-top-0">
                                            #{order.id}
                                        </td>
                                        <td className="align-middle border-top-0">
                                            {order.created_at
                                                ? new Date(
                                                      order.created_at,
                                                  ).toLocaleDateString(
                                                      "en-GB",
                                                      {
                                                          day: "numeric",
                                                          month: "long",
                                                          year: "numeric",
                                                      },
                                                  )
                                                : "-"}
                                        </td>
                                        <td className="align-middle border-top-0">
                                            {count}
                                        </td>
                                        <td className="align-middle border-top-0">
                                            <span className={`badge ${badge}`}>
                                                {status}
                                            </span>
                                        </td>
                                        <td className="align-middle border-top-0">
                                            $
                                            {Number(order.total || 0).toFixed(
                                                2,
                                            )}
                                        </td>
                                    </tr>
                                );
                            })}
                            {rows.length === 0 && (
                                <tr>
                                    <td
                                        colSpan="7"
                                        className="text-center text-muted py-6"
                                    >
                                        No orders found.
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
