import React, { useState } from 'react';
import { ethers } from 'ethers';

const Donation = () => {
  const [amount, setAmount] = useState('');
  const [recipient, setRecipient] = useState('');

  const handleDonation = async () => {
    if (!window.ethereum) {
      alert('Please install MetaMask!');
      return;
    }

    try {
      await window.ethereum.request({ method: 'eth_requestAccounts' });
      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const signer = provider.getSigner();
      const tx = await signer.sendTransaction({
        to: recipient,
        value: ethers.utils.parseEther(amount),
      });
      console.log('Transaction sent:', tx.hash);
      alert('Donation sent successfully!');
    } catch (error) {
      console.error('Error sending donation:', error);
      alert('Error sending donation. Please check the console for details.');
    }
  };

  return (
    <div>
      <h2>Make a Donation</h2>
      <div>
        <label>Amount (ETH):</label>
        <input
          type="text"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </div>
      <div>
        <label>Recipient Address:</label>
        <input
          type="text"
          value={recipient}
          onChange={(e) => setRecipient(e.target.value)}
        />
      </div>
      <button onClick={handleDonation}>Donate</button>
    </div>
  );
};

export default Donation;
