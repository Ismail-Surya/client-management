import { useAuth } from "../auth/AuthContext";
import { Link,useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import type { FormEvent } from "react";
import { api } from "../api/api";
import { parseApiError } from "../api/apiError";
import type { AuthResponse } from "../types/types"

export function LoginPage () {

    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const [ usernameOrEmail, setUsernameOrEmail ] = useState("");
    const [ password, setPassword ] = useState("");
    const [ errorMessage, setErrorMessage ] = useState<string | null>(null);
    const [ submitting, setSubmitting ] = useState(false);

    // ProtectedRoute passes state.from when redirecting to /login
    // If present, navigate there after a successful login

    const from = (location.state as { from?: { pathname: string } } | null)?.from?.pathname ?? "/clients";

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        setErrorMessage(null);
        setSubmitting(true);

        try {
            const response = await api.post<AuthResponse>("/auth/login", {
                usernameOrEmail,
                password
            });

            login(response.data);
            navigate(from, { replace: true });
        } catch (err) {
            setErrorMessage(parseApiError(err).message);
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <div className = "auth-page">
            <form className = "auth-card" onSubmit = { handleSubmit }>
                <h1>Sign in</h1>

                { errorMessage && <div className="form-error">{ errorMessage }</div> }

                <label>
                    Username or Email
                    <input
                        type = "text"
                        value = { usernameOrEmail }
                        onChange = { (e) => setUsernameOrEmail(e.target.value) }
                        required
                        autoComplete = "username"
                        autoFocus
                    />
                </label>
                
                <label>
                    Password
                    <input
                        type="password"
                        value = { password }
                        onChange = { (e) => setPassword(e.target.value) }
                        required
                        autoComplete = "current-password"
                    />
                </label>

                <button type = "submit" disabled = { submitting }>
                    { submitting ? "Signing in ..." : "Sign in" }
                </button>

                <p className="auth-link">
                    Don't have an account? <Link to = "/register">Register</Link>
                </p>
            </form>
        </div>
    );
}