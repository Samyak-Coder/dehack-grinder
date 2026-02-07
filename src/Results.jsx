import SeniorCard from "./components/Card";

export default function Results({ filteredSolutions }) {
  if (!filteredSolutions || filteredSolutions.length === 0) {
    return <p>No matches found.</p>;
  }

  return (
    <div className="senior-grid">
      {filteredSolutions.map((senior) => (
        <SeniorCard key={senior.Id} senior={senior} />
      ))}
    </div>
  );
}
