import type { PropsWithChildren } from "react"

export default function ErrorMessage({children}:PropsWithChildren) {
  return (
    <p className="bg-red-600 p-2 font-bold text-sm text-center text-white">{children}</p>
  )
}
