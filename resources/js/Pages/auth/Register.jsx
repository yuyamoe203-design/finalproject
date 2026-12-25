import { useForm } from "@inertiajs/react";

export default function Register() {
    const { data, setData, post, processing, errors } = useForm({
        floating_email: "",
        floating_password: "",
        repeat_password: "",
        floating_first_name: "",
        floating_last_name: "",
        floating_phone: "",
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post("/register");
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="mx-auto mt-5"
            style={{ maxWidth: "480px" }}
        >
            <h2 className="mb-4 text-center">Create Account</h2>

            <div className="form-floating mb-3">
                <input
                    type="email"
                    name="floating_email"
                    id="floating_email"
                    className={`form-control ${errors.floating_email ? "is-invalid" : ""}`}
                    placeholder="name@example.com"
                    value={data.floating_email}
                    onChange={(e) => setData("floating_email", e.target.value)}
                    required
                />
                <label htmlFor="floating_email">Email address</label>
                {errors.floating_email && (
                    <div className="invalid-feedback">
                        {errors.floating_email}
                    </div>
                )}
            </div>

            <div className="form-floating mb-3">
                <input
                    type="password"
                    name="floating_password"
                    id="floating_password"
                    className={`form-control ${errors.floating_password ? "is-invalid" : ""}`}
                    placeholder="Password"
                    value={data.floating_password}
                    onChange={(e) =>
                        setData("floating_password", e.target.value)
                    }
                    required
                />
                <label htmlFor="floating_password">Password</label>
                {errors.floating_password && (
                    <div className="invalid-feedback">
                        {errors.floating_password}
                    </div>
                )}
            </div>

            <div className="form-floating mb-3">
                <input
                    type="password"
                    name="repeat_password"
                    id="floating_repeat_password"
                    className="form-control"
                    placeholder="Confirm password"
                    value={data.repeat_password}
                    onChange={(e) => setData("repeat_password", e.target.value)}
                    required
                />
                <label htmlFor="floating_repeat_password">
                    Confirm password
                </label>
            </div>

            <div className="row g-3 mb-3">
                <div className="col-md-6">
                    <div className="form-floating">
                        <input
                            type="text"
                            name="floating_first_name"
                            id="floating_first_name"
                            className="form-control"
                            placeholder="First name"
                            value={data.floating_first_name}
                            onChange={(e) =>
                                setData("floating_first_name", e.target.value)
                            }
                            required
                        />
                        <label htmlFor="floating_first_name">First name</label>
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="form-floating">
                        <input
                            type="text"
                            name="floating_last_name"
                            id="floating_last_name"
                            className="form-control"
                            placeholder="Last name"
                            value={data.floating_last_name}
                            onChange={(e) =>
                                setData("floating_last_name", e.target.value)
                            }
                            required
                        />
                        <label htmlFor="floating_last_name">Last name</label>
                    </div>
                </div>
            </div>

            <div className="row g-3 mb-4">
                <div className="col-md-6">
                    <div className="form-floating">
                        <input
                            type="tel"
                            name="floating_phone"
                            id="floating_phone"
                            className="form-control"
                            placeholder="123-456-7890"
                            value={data.floating_phone}
                            onChange={(e) =>
                                setData("floating_phone", e.target.value)
                            }
                        />
                        <label htmlFor="floating_phone">Phone number</label>
                    </div>
                </div>
            </div>

            <button
                type="submit"
                className="btn btn-primary w-100 py-2"
                disabled={processing}
            >
                {processing ? "Sending code..." : "Register"}
            </button>
        </form>
    );
}
