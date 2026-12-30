'use client'

import { SignIn } from '@clerk/nextjs'

export function HeliosSignIn() {
  return (
    <SignIn
      routing="hash"
      forceRedirectUrl="/helios-ai/workspace"
      signUpForceRedirectUrl="/helios-ai/workspace"
      appearance={{
        variables: {
          colorPrimary: 'oklch(0.76 0.12 215)',
          colorBackground: 'oklch(0.2 0.01 250)',
          colorForeground: 'oklch(0.97 0 0)',
          colorMutedForeground: 'oklch(0.75 0.01 250)',
          colorInput: 'oklch(0.25 0.01 250)',
          colorInputForeground: 'oklch(0.97 0 0)',
          borderRadius: '0.9rem',
        },
      }}
    />
  )
}
