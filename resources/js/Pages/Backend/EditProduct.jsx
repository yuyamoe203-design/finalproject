import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import BackendLayout from "./layouts/BackendLayout.jsx";
import { Link, usePage, router } from "@inertiajs/react";
import { toast } from "react-toastify";

export default function EditProduct() {
    const { product, category } = usePage().props;

    let current = [];
    try {
        const arr = JSON.parse(p.image || "[]");
        current = Array.isArray(arr) ? arr : [arr];
    } catch {}
    const [form, setForm] = useState({
        id: product.id || "",
        name: product.name || "",
        category_id: product.category_id || "",
        weight: product.weight || "",
        price: product.price ?? "",
        sale_price: product.sale_price ?? "",
        tag: product.tag || "",
        status: !!Number(product.status),
        slug: product.slug || "",
    });
    const [newImgs, setNewImgs] = useState([]);
    const onFiles = (e) =>
        setNewImgs(
            Array.from(e.target.files || []).map((f) => URL.createObjectURL(f)),
        );
    const submit = (e) => {
        e.preventDefault();

        const data = new FormData();

        data.append("_method", "post");
        data.append("name", form.name);
        data.append("category_id", form.category_id);
        data.append("weight", form.weight);
        data.append("price", form.price);
        data.append("sale_price", form.sale_price);
        data.append("tag", form.tag);
        data.append("status", form.status ? "1" : "0");
        data.append("slug", form.slug);

        const file = document.querySelector('input[type="file"]')?.files?.[0];

        if (file) {
            data.append("image", file);
        }

        router.post(`/admin/updateproduct/${form.id}`, data, {
            onSuccess: () => {
                console.log("Product updated successfully");
            },
            onError: (errors) => {
                console.log(errors);
            },
        });
    };
    const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
    return (
        <BackendLayout>
            <div className="mb-8 row">
                <div className="col-md-12">
                    <div className="d-md-flex justify-content-between align-items-center">
                        <div>
                            <h2>Edit Product</h2>
                            <nav aria-label="breadcrumb">
                                <ol className="mb-0 breadcrumb">
                                    <li className="breadcrumb-item">
                                        <Link
                                            href="/dashboard"
                                            className="text-inherit"
                                        >
                                            Dashboard
                                        </Link>
                                    </li>
                                    <li className="breadcrumb-item">
                                        <Link
                                            href="/dashboard/products"
                                            className="text-inherit"
                                        >
                                            Products
                                        </Link>
                                    </li>
                                    <li
                                        className="breadcrumb-item active"
                                        aria-current="page"
                                    >
                                        Edit Product
                                    </li>
                                </ol>
                            </nav>
                        </div>
                        <div>
                            <Link
                                href="/dashboard/products"
                                className="btn btn-light"
                            >
                                Back to Product
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
            <div className="row">
                <div className="col-lg-8 col-12">
                    <div className="mb-6 card card-lg">
                        <div className="p-6 card-body">
                            <h4 className="mb-4 h5">Product Information</h4>
                            <form onSubmit={submit}>
                                <div className="row">
                                    <div className="mb-3 col-lg-6">
                                        <label className="form-label">
                                            Title
                                        </label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            value={form.name}
                                            onChange={(e) =>
                                                set("name", e.target.value)
                                            }
                                        />
                                    </div>
                                    <div className="mb-3 col-lg-6">
                                        <label className="form-label">
                                            Product Category
                                        </label>
                                        <select
                                            value={form.category_id}
                                            onChange={(e) =>
                                                set(
                                                    "category_id",
                                                    e.target.value,
                                                )
                                            }
                                            className="form-select"
                                        >
                                            <option value="">
                                                Product Category
                                            </option>
                                            {category.map((c) => (
                                                <option key={c.id} value={c.id}>
                                                    {c.name}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="mb-3 col-lg-6">
                                        <label className="form-label">
                                            Weight
                                        </label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            value={form.weight}
                                            onChange={(e) =>
                                                set("weight", e.target.value)
                                            }
                                        />
                                    </div>
                                    <div className="mb-3 col-lg-6">
                                        <label className="form-label">
                                            Slug
                                        </label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            value={form.slug}
                                            onChange={(e) =>
                                                set("slug", e.target.value)
                                            }
                                        />
                                    </div>
                                    <div className="mb-3 col-lg-12">
                                        <label className="form-label">
                                            Status
                                        </label>
                                        <div className="form-check form-switch">
                                            <input
                                                checked={form.status}
                                                onChange={(e) =>
                                                    set(
                                                        "status",
                                                        e.target.checked,
                                                    )
                                                }
                                                className="form-check-input"
                                                type="checkbox"
                                                id="epstatus"
                                            />
                                            <label
                                                className="form-check-label"
                                                htmlFor="epstatus"
                                            >
                                                Active
                                            </label>
                                        </div>
                                    </div>
                                    <div className="mt-4 mb-3 col-lg-12">
                                        <h4 className="mb-3 h5">
                                            Product Images
                                        </h4>
                                        <div className="flex-wrap gap-2 d-flex mb-3">
                                            {newImgs.length
                                                ? newImgs.map((im, i) => (
                                                      <img
                                                          key={i}
                                                          src={im}
                                                          className="rounded border"
                                                          style={{
                                                              width: 110,
                                                              height: 110,
                                                              objectFit:
                                                                  "cover",
                                                          }}
                                                      />
                                                  ))
                                                : current.map((im, i) => (
                                                      <img
                                                          key={i}
                                                          src={`/images/products/${im}`}
                                                          className="rounded border"
                                                          style={{
                                                              width: 110,
                                                              height: 110,
                                                              objectFit:
                                                                  "cover",
                                                          }}
                                                      />
                                                  ))}
                                        </div>
                                        <label
                                            htmlFor="editimgs"
                                            className="p-3 text-center border border-2 rounded form-label d-block mb-0"
                                            style={{
                                                borderStyle: "dashed",
                                                cursor: "pointer",
                                            }}
                                        >
                                            <img
                                                src="/images/cloud-upload-svgrepo.svg"
                                                className="w-25"
                                                alt=""
                                            />
                                            <div>
                                                {newImgs.length
                                                    ? "Change selected images"
                                                    : "Attach new images"}
                                            </div>
                                            <small className="text-muted">
                                                Leave empty to keep current
                                                images
                                            </small>
                                        </label>
                                        <input
                                            onChange={onFiles}
                                            type="file"
                                            accept="image/*"
                                            id="editimgs"
                                            className="d-none"
                                            multiple
                                        />
                                    </div>
                                    <div className="mt-3 mb-3 col-lg-12">
                                        <div className="mb-3">
                                            <label className="form-label">
                                                Product Price
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={form.price}
                                                onChange={(e) =>
                                                    set("price", e.target.value)
                                                }
                                            />
                                        </div>
                                        <div className="mb-3">
                                            <label className="form-label">
                                                Sale Price
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={form.sale_price ?? ""}
                                                onChange={(e) =>
                                                    set(
                                                        "sale_price",
                                                        e.target.value,
                                                    )
                                                }
                                            />
                                        </div>
                                        <div className="mb-3">
                                            <label className="form-label">
                                                Tag
                                            </label>
                                            <select
                                                value={form.tag}
                                                onChange={(e) =>
                                                    set("tag", e.target.value)
                                                }
                                                className="form-select"
                                            >
                                                <option value="">
                                                    Select Tag
                                                </option>
                                                <option value="Hot">Hot</option>
                                                <option value="Sale">
                                                    Sale
                                                </option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="mb-3 col-12">
                                        <button
                                            type="submit"
                                            className="btn main-theme"
                                        >
                                            Update Product
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </BackendLayout>
    );
}
