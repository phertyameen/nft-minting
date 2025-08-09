import { useState } from "react";
import "./App.css";
import { ethers } from "ethers";
import MyNFT from "./contracts/MyNFT.json";

const CONTRACT_ADDRESS = import.meta.env.VITE_CONTRACT_ADDRESS;

function App() {
  const [account, setAccount] = useState<string>("");
  const [tokenURI, setTokenURI] = useState<string>("");

  const connectWallet = async () => {
    if ((window as any).ethereum) {
      const accounts = await (window as any).ethereum.request({
        method: "eth_requestAccounts",
      });
      setAccount(accounts[0]);
    } else {
      alert("Please install MetaMask!");
    }
  };

  const mintNFT = async () => {
    if (!account) return alert("Connect wallet first!");
    const provider = new ethers.BrowserProvider((window as any).ethereum);
    const signer = await provider.getSigner();

    if (!CONTRACT_ADDRESS) {
      throw new Error('add a CONTRACT_ADDRESS to your .env');
      
    }
    const contract = new ethers.Contract(CONTRACT_ADDRESS, MyNFT.abi, signer);

    const tx = await contract.mintNFT(account, tokenURI);
    await tx.wait();
    alert("NFT Minted!");
  };

  return (
    <>
      <div style={{ padding: "20px" }}>
        <h1>Mint Your NFT</h1>
        {!account && <button onClick={connectWallet}>Connect Wallet</button>}
        {account && <p>Connected: {account}</p>}

        <input
          type="text"
          placeholder="Enter Token URI"
          value={tokenURI}
          onChange={(e) => setTokenURI(e.target.value)}
        />
        <button onClick={mintNFT}>Mint NFT</button>
      </div>
    </>
  );
}

export default App;
