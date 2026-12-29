import { createListenerMiddleware, isRejected } from "@reduxjs/toolkit"
import { toast } from "react-toastify"

export const errorListenerMiddleware = createListenerMiddleware()

errorListenerMiddleware.startListening({
  matcher: isRejected,
  effect: action => {
    const error = (action.payload ?? action.error) as {
      status?: number | string
      data?: { status_message?: string }
      message?: string
      error?: string
      name?: string
    }

    let message = "Something went wrong"

    if (error?.status === "FETCH_ERROR") {
      message = "Network error. Please check your internet connection."
    } else if (error?.name === "ZodError" || error?.status === "CUSTOM_ERROR") {
      message = "Data validation error: invalid response from server."
    } else if (error?.data?.status_message) {
      message = error.data.status_message
    } else if (error?.error || error?.message) {
      message = error.error || error.message || message
    }

    toast.error(message, { toastId: message })
  },
})
