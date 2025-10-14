import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { WagmiProvider, createConfig, http } from 'wagmi';
import { mainnet, polygon, arbitrum, optimism, base, sepolia } from 'wagmi/chains'; // Import necessary chains
import { RainbowKitProvider, getDefaultConfig, darkTheme } from '@rainbow-me/rainbowkit'; // Import RainbowKit components
import '@rainbow-me/rainbowkit/styles.css';

// Use env variable for WalletConnect Project ID; CRA uses REACT_APP_ prefix
const projectId = process.env.REACT_APP_WALLETCONNECT_PROJECT_ID || '';

// Build config depending on availability of WalletConnect projectId
const chains = [mainnet, polygon, optimism, arbitrum, base, sepolia];
const config = projectId
  ? getDefaultConfig({
      appName: 'DigiLinex',
      projectId,
      chains,
      shimDisconnect: true,
      _analyticsOptions: { enabled: false },
    })
  : createConfig({
      chains,
      transports: chains.reduce((acc, chain) => {
        acc[chain.id] = http();
        return acc;
      }, {}),
      multiInjectedProviderDiscovery: false,
    });

// Create a single QueryClient instance
const queryClient = new QueryClient();

export const Web3Provider = ({ children }) => {
  // Graceful fallback if projectId missing
  if (!projectId) {
    console.warn('WalletConnect project ID is not set. Set REACT_APP_WALLETCONNECT_PROJECT_ID to enable WalletConnect.');
  }

  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        {projectId ? (
          <RainbowKitProvider theme={darkTheme()}>{children}</RainbowKitProvider>
        ) : (
          children
        )}
      </QueryClientProvider>
    </WagmiProvider>
  );
};

export default Web3Provider;