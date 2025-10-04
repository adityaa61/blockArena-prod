import MintCard from "../MintCard";

export default function MintCardExample() {
  return (
    <div className="p-6">
      <MintCard onMintComplete={(card) => console.log("Minted:", card)} />
    </div>
  );
}
