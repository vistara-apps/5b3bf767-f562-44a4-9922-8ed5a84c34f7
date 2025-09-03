import { createPublicClient, createWalletClient, http, parseEther } from 'viem';
import { base } from 'viem/chains';

// Create clients for Base network
export const publicClient = createPublicClient({
  chain: base,
  transport: http('https://mainnet.base.org'),
});

export interface TipTransaction {
  from: string;
  to: string;
  amount: string;
  token: 'ETH' | 'USDC';
}

export async function sendTip(transaction: TipTransaction): Promise<string | null> {
  try {
    // This would typically be handled by the wallet provider
    // In a real implementation, this would use wagmi or similar
    
    // For ETH tips
    if (transaction.token === 'ETH') {
      // Simulate transaction hash for demo
      return '0x' + Math.random().toString(16).substring(2, 66);
    }
    
    // For USDC tips, you would interact with the USDC contract
    // This is a simplified example
    return '0x' + Math.random().toString(16).substring(2, 66);
  } catch (error) {
    console.error('Error sending tip:', error);
    return null;
  }
}

export async function getTransactionStatus(txHash: string): Promise<'pending' | 'success' | 'failed'> {
  try {
    const receipt = await publicClient.getTransactionReceipt({ hash: txHash as `0x${string}` });
    return receipt.status === 'success' ? 'success' : 'failed';
  } catch (error) {
    // Transaction might still be pending
    return 'pending';
  }
}

export function formatEthAmount(amount: string): string {
  return parseFloat(amount).toFixed(4);
}
