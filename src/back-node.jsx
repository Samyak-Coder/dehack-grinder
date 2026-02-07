import { useOnboardingStore } from "@/store/onboardingStore";
import { useState, useEffect } from "react";
import Seniors_Data from "./senior-data";
import Results from "./Results";

function BackNode() {
  const finalDataSet = useOnboardingStore((state) => state.finalDataSet);

  const [matchedIds, setMatchedIds] = useState([]);
  const [filteredSeniors, setFilteredSeniors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // 🛡 Guard: wait for onboarding data
  if (!finalDataSet || finalDataSet.length === 0) {
    return <p>Loading onboarding data...</p>;
  }

  const data = finalDataSet[0];

  const prompt = `I was born on ${data.dob}. I am from ${
    data.homeState
  }, I speak ${data.languages.join(", ")}. My academic interests are ${
    data.academicInterests.join(", ")
  }. I would like to learn ${data.futurePlans.join(", ")}. I play ${
    data.sports.join(", ")
  }. My hobbies are ${data.hobbies.join(
    ", "
  )}. I have accomplished in: ${data.accomplishments} and acquired these skills: ${data.skills.join(
    ", "
  )}.`;

  useEffect(() => {
    let isMounted = true;

    const sendToBackend = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch("http://localhost:8000/match", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            student_prompt: prompt,
          }),
        });

        if (!res.ok) {
          throw new Error(`Server error: ${res.status}`);
        }

        const result = await res.json();

        // ✅ correct response shape
        const ids = result.matched_ids || [];

        const seniors = ids
          .map((id) => Seniors_Data.find((s) => s.Id === id))
          .filter(Boolean);

        if (isMounted) {
          setMatchedIds(ids);
          setFilteredSeniors(seniors);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    sendToBackend();

    return () => {
      isMounted = false;
    };
  }, [prompt]);

  return (
    <div style={{ padding: 20 }}>
      <h2>Here are your matches,</h2>
      <h3>keep grinding..</h3>
      {loading && <p>Matching...</p>}

      {error && (
        <p style={{ color: "red" }}>
          Error: {error}
        </p>
      )}

      {matchedIds.length > 0 && (
        <div className="center-bn">
         <Results filteredSolutions={filteredSeniors} />
        </div>
      )}

    </div>
  );
}

export default BackNode;
