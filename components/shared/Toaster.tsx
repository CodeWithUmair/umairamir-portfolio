// components/shared/Toaster.tsx
import toast from 'react-hot-toast'

type Id = { current: string | null }

const successToastId: Id = { current: null }
const errorToastId: Id = { current: null }

export const NotifySuccess = (msg: string) => {
    if (successToastId.current) toast.dismiss(successToastId.current)
    successToastId.current = toast.success(msg, { duration: 5000 })
}

export const NotifyError = (msg: string, durationInMs?: number) => {
    try {
        if (errorToastId.current) toast.dismiss(errorToastId.current)
        errorToastId.current = toast.error(msg, { duration: durationInMs ?? 5000 })
    } catch (err) {
        console.log('NotifyError:', err)
    }
}