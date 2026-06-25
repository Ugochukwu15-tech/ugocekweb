declare module 'next/link'
declare module 'react/jsx-runtime'
declare module 'next/head'
declare module 'next/image'

// Fallback JSX intrinsic elements to avoid 'no JSX IntrinsicElements' when types aren't installed
declare namespace JSX {
  interface IntrinsicElements {
    [elemName: string]: any
  }
}
