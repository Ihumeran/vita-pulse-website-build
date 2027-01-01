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
          colorPrimary: 'oklch(0.3 0.035 252)',
          colorBackground: 'oklch(0.99 0.008 222)',
          colorForeground: 'oklch(0.28 0.03 252)',
          colorMutedForeground: 'oklch(0.47 0.03 250)',
          colorInput: 'oklch(1 0 0)',
          colorInputForeground: 'oklch(0.28 0.03 252)',
          borderRadius: '0.9rem',
        },
      }}
    />
  )
}
