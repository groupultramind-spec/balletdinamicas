/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_GEMINI_API_KEY: string
  readonly VITE_SYNCPAY_API_URL: string
  readonly VITE_SYNCPAY_PUBLIC_KEY: string
  readonly VITE_SYNCPAY_SECRET_KEY: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
