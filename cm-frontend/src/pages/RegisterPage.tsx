import { useAuth } from "../auth/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import type { FieldErrors } from "../types/types";
import type { FormEvent } from "react";
import { useState } from "react";
import { api } from "../api/api";
import { parseApiError } from "../api/apiError";

export function RegisterPage () {

    const { login } = useAuth();
    const navigate = useNavigate();

    const [ username, setUsername ] = useState("");
    const [ email, setEmail ] = useState("");
    const [ password, setPassword ] = useState("");
    const [ errorMessage, setErrorMessage ] = useState<string | null>(null);
    const [ fieldErrors, setFieldErrors ] = useState<FieldErrors>({});
    const [ submitting, setSubmitting ] = useState(false);

    async function handleSubmit (e: FormEvent) {

        e.preventDefault();
        setErrorMessage(null);
        setFieldErrors({});
        setSubmitting(true);

        try {

            const response = await api.post("/auth/register", {
                username,
                email,
                password
            });

            login(response.data);

            navigate("/clients", { replace: true });

        } catch (err) {
            const parsed = parseApiError(err);
            setErrorMessage(parsed.message);
            setFieldErrors(parsed.fieldErrors);
        } finally {
            setSubmitting(false);
        }

    }

    return (
        <div className="auth-page">
            <form className="auth-card" onSubmit = { handleSubmit }>
                <h1>Create account</h1>

                { errorMessage && <div className="form-error">{ errorMessage }</div> }

                <label>
                    Username
                    <input
                        type = "text"
                        value = { username }
                        onChange = { (e) => setUsername(e.target.value) }
                        required
                        minLength = {3}
                        maxLength = {50}
                        autoComplete = "username"
                        autoFocus
                    />

                    { fieldErrors.username && (
                        <span className="field-error">{ fieldErrors.username }</span>
                    ) }
                </label>

                <label>
                    Email
                    <input
                        type="email"
                        value = {email}
                        onChange = { (e) => setEmail(e.target.value) }
                        required
                        maxLength = {100}
                        autoComplete = "email"
                    />
                    { fieldErrors.email && (
                        <span className="field-error">{ fieldError.email }</span>
                    ) }
                </label>

                <label>
                    Password
                    <input
                        type="password"
                        value = {password}
                        onChange = { (e) => setPassword(e.target.value) }
                        required
                        minLength = {8}
                        maxLength = {72}
                        auto-complete = "new-password"
                    />
                    { fieldErrors.password && (
                        <span className="field-error">{ fieldErrors.password }</span>
                    ) }
                </label>

                <button type = "submit" disabled = {submitting} >
                    { submitting ? "Creating ..." : "Create account" }
                </button>

                <p className="auth-link">
                    Already have an account? <Link to = "/login">Sign In</Link>
                </p>
            </form>
        </div>
    );
}