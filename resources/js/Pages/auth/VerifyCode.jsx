import { useForm, usePage } from "@inertiajs/react";

export default function VerifyCode() {
    const { email } = usePage().props;
    const { data, setData, post, processing, errors } = useForm({
        code: "",
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post("/register/verify");
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="mx-auto mt-5"
            style={{ maxWidth: "420px" }}
        >
            <h2 className="mb-2 text-center">Verify Email</h2>
            <p className="text-muted text-center mb-4">
                We sent a 6-digit code to <strong>{email}</strong>
            </p>

            <div className="form-floating mb-3">
                <input
                    type="text"
                    name="code"
                    id="verify_code"
                    maxLength={6}
                    className={`form-control text-center fs-4 ${errors.code ? "is-invalid" : ""}`}
                    placeholder="123456"
                    value={data.code}
                    onChange={(e) => setData("code", e.target.value)}
                    required
                />
                <label htmlFor="verify_code">6-Digit Code</label>
                {errors.code && (
                    <div className="invalid-feedback">{errors.code}</div>
                )}
            </div>

            <button
                type="submit"
                className="btn btn-primary w-100 py-2"
                disabled={processing}
            >
                {processing ? "Verifying..." : "Verify & Create Account"}
            </button>
        </form>
    );
}
