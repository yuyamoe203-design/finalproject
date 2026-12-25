import { Link, useForm } from "@inertiajs/react";

export default function Login() {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: "",
        password: "",
        remember: false,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post("/login", {
            onFinish: () => reset("password"),
        });
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="mx-auto mt-5"
            style={{ maxWidth: "420px" }}
        >
            <h2 className="mb-4 text-center">Login</h2>

            <div className="form-floating mb-3">
                <input
                    type="email"
                    name="email"
                    id="login_email"
                    className={`form-control ${errors.email ? "is-invalid" : ""}`}
                    placeholder="name@example.com"
                    value={data.email}
                    onChange={(e) => setData("email", e.target.value)}
                    required
                />
                <label htmlFor="login_email">Email address</label>
                {errors.email && (
                    <div className="invalid-feedback">{errors.email}</div>
                )}
            </div>

            <div className="form-floating mb-3">
                <input
                    type="password"
                    name="password"
                    id="login_password"
                    className={`form-control ${errors.password ? "is-invalid" : ""}`}
                    placeholder="Password"
                    value={data.password}
                    onChange={(e) => setData("password", e.target.value)}
                    required
                />
                <label htmlFor="login_password">Password</label>
                {errors.password && (
                    <div className="invalid-feedback">{errors.password}</div>
                )}
            </div>

            <div className="form-check mb-4">
                <input
                    type="checkbox"
                    id="remember"
                    name="remember"
                    className="form-check-input"
                    checked={data.remember}
                    onChange={(e) => setData("remember", e.target.checked)}
                />
                <label htmlFor="remember" className="form-check-label">
                    Remember me
                </label>
            </div>

            <button
                type="submit"
                className="btn btn-primary w-100 py-2 mb-3"
                disabled={processing}
            >
                {processing ? "Signing in..." : "Login"}
            </button>

            <p className="text-center text-muted mb-0">
                Don&apos;t have an account?{" "}
                <Link href="/register">Register</Link>
            </p>
        </form>
    );
}
