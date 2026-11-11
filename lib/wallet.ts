// Wallet connection utilities for MetaMask
import { BrowserProvider, type JsonRpcSigner } from "ethers"

declare global {
  interface Window {
    ethereum?: any
  }
}

export async function connectWallet(): Promise<{ address: string; signer: JsonRpcSigner }> {
  if (typeof window === "undefined" || !window.ethereum) {
    throw new Error("MetaMask is not installed")
  }

  const provider = new BrowserProvider(window.ethereum)
  await provider.send("eth_requestAccounts", [])
  const signer = await provider.getSigner()
  const address = await signer.getAddress()

  return { address, signer }
}

export async function signMessage(signer: JsonRpcSigner, message: string): Promise<string> {
  return await signer.signMessage(message)
}

export function isMetaMaskInstalled(): boolean {
  return typeof window !== "undefined" && typeof window.ethereum !== "undefined"
}
