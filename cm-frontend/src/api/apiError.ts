import type { FieldErrors, ApiError } from "../types/types";
import { AxiosError } from "axios";

export interface ParsedApiError {
    message: string;
    fieldErrors: FieldErrors;
}

/**
 * Covnerts an axios error into a human-readable message and per-field errors.
 * Handles three cases the backend produces:
 * - 400 with fieldErrors (validation)
 * - 409 (duplicate resource)
 * - 401 (bad credentials)
 * - anything else (generic message from the backend or fallback)
 */

export function parseApiError (err: unknown): ParsedApiError {
    if (err instanceof AxiosError && err.response?.data) {
        const data = err.response.data as ApiError;

        return {
            message: data.message ?? "Request failed",
            fieldErrors: data.FieldErrors ?? {},
        }
    }

    return {
        message: "Something went wrong. Please try again.",
        fieldErrors: {},
    }
}