import WalletConnect from "../WalletConnect";

export default function WalletConnectExample() {
  return (
    <div className="max-w-md mx-auto p-6">
      <WalletConnect onConnect={(address) => console.log("Connected:", address)} />
    </div>
  );
}
