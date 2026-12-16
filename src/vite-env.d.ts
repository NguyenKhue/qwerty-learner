/// <reference types="vite/client" />
declare const REACT_APP_DEPLOY_ENV: string
declare const LATEST_COMMIT_HASH: string

/** `VITE_API_URL` holds the address of a data server on another origin (see docs/deploy.md); unset means this origin. */
interface ImportMetaEnv {
  readonly VITE_API_URL?: string
}
