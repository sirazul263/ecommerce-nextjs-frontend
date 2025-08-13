import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function numberWithCommas(value: number | string): string {
  // Ensure the value is a number before converting it to a string
  if (typeof value === "string") {
    value = parseFloat(value);
  }

  // Ensure the value is rounded to two decimal places
  let convertedAmount: number | string = Math.ceil(value * 100) / 100;

  // If the value has a fractional part, ensure it's formatted to 2 decimal places
  if (convertedAmount % 1 !== 0) {
    convertedAmount = convertedAmount.toFixed(2);
  }

  // Add commas as thousand separators
  return convertedAmount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

type ErrorObject = {
  errors?: unknown;
  message?: unknown;
  response?: {
    data?: {
      message?: string;
    };
  };
};

export const getErrorMessage = (err: unknown): string => {
  if (typeof err === "object" && err !== null) {
    const errorObj = err as ErrorObject;
    if (errorObj.response && errorObj.response.data) {
      return errorObj.response.data?.message || "Unknown error";
    }
    // Handle errors: [{ field: string, message: string }]
    if (errorObj.errors) {
      const errors = errorObj.errors;

      if (Array.isArray(errors) && errors.length > 0) {
        const firstError = errors[0];
        if (
          typeof firstError === "object" &&
          firstError !== null &&
          "message" in firstError &&
          typeof (firstError as { message?: unknown }).message === "string"
        ) {
          return (firstError as { message: string }).message;
        }
      }

      if (
        typeof errors === "object" &&
        errors !== null &&
        !Array.isArray(errors)
      ) {
        const firstFieldErrors = Object.values(errors)[0];
        if (
          Array.isArray(firstFieldErrors) &&
          firstFieldErrors.length > 0 &&
          typeof firstFieldErrors[0] === "string"
        ) {
          return firstFieldErrors[0];
        }
      }
    }

    // Handle message: string | object
    if (errorObj.message) {
      const message = errorObj.message;
      if (typeof message === "string") {
        return message;
      }

      if (typeof message === "object" && message !== null) {
        const first = Object.values(message)[0];
        if (
          Array.isArray(first) &&
          first.length > 0 &&
          typeof first[0] === "string"
        ) {
          return first[0];
        }
      }
    }
  }

  return "An unknown error occurred";
};

export const getMessage = (res: unknown): string | undefined => {
  // First, check if `err` is an object and not null
  if (typeof res === "object" && res !== null) {
    // Now, narrow the type of `err` by checking for the `message` property

    // Check if `err` has a `message` property
    if ("message" in res) {
      if (typeof res.message === "object" && res.message !== null) {
        return Object.values(res.message)[0][0] || "An unknown error occurred";
      }

      if (typeof res.message === "string") {
        return res.message;
      }
    }
    // If `err` doesn't have the expected structure, return a default message
    return "An unknown error occurred";
  }
};
