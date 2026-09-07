'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { WagmiProvider } from 'wagmi'
import { RainbowKitProvider, darkTheme } from '@rainbow-me/rainbowkit'
import { config } from '@/config/wagmi'
import { Toaster } from 'react-hot-toast'

import '@rainbow-me/rainbowkit/styles.css'

const queryClient = new QueryClient()

// 自定义 RainbowKit 主题
const customTheme = darkTheme({
  accentColor: '#00D4FF',
  accentColorForeground: 'white',
  borderRadius: 'medium',
  fontStack: 'system',
  overlayBlur: 'small',
})

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider
          theme={{
            ...customTheme,
            colors: {
              ...customTheme.colors,
              modalBackground: '#12121A',
              modalBorder: '#1E1E2E',
            },
          }}
          modalSize="compact"
        >
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#12121A',
                color: '#fff',
                border: '1px solid rgba(0, 212, 255, 0.3)',
              },
              success: {
                iconTheme: {
                  primary: '#39FF14',
                  secondary: '#12121A',
                },
              },
              error: {
                iconTheme: {
                  primary: '#FF006E',
                  secondary: '#12121A',
                },
              },
            }}
          />
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  )
}
