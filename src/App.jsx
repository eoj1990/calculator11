import { useState } from "react";

export default function GradeCalculator() {
  const [inputs, setInputs] = useState({
    foodCostDelta: "",
    operatingCostDelta: "",
    prAccuracyNonTipped: "",
    prAccuracyTipped: "",
    overtimeHours: "",
    weekNumber: "",
    daPTD: ""
  });

  const [totalPoints, setTotalPoints] = useState(null);
  const [grade, setGrade] = useState("");
  const [breakdown, setBreakdown] = useState({});
  const [projectedOT, setProjectedOT] = useState(null);

  const handleChange = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
  };

  const calculatePoints = () => {
    let points = 0;
    let breakdown = {};

    const food = parseFloat(inputs.foodCostDelta);
    if (food <= -0.1) {
      points += 13;
      breakdown.food = "13 / 13";
    } else if (food <= 0.3) {
      points += 9;
      breakdown.food = "9 / 13";
    } else if (food <= 0.7) {
      points += 5;
      breakdown.food = "5 / 13";
    } else if (food <= 1.0) {
      points += 2;
      breakdown.food = "2 / 13";
    } else {
      breakdown.food = "0 / 13";
    }

    const op = parseFloat(inputs.operatingCostDelta);
    if (op <= -0.3) {
      points += 9;
      breakdown.operating = "9 / 9";
    } else if (op <= 0.2) {
      points += 4;
      breakdown.operating = "4 / 9";
    } else {
      breakdown.operating = "0 / 9";
    }

    const prNonTipped = parseFloat(inputs.prAccuracyNonTipped);
    if (prNonTipped >= 120) {
      breakdown.prNonTipped = "0 / 9";
    } else if (prNonTipped >= 115) {
      points += 6;
      breakdown.prNonTipped = "6 / 9";
    } else if (prNonTipped >= 95) {
      points += 9;
      breakdown.prNonTipped = "9 / 9";
    } else if (prNonTipped >= 90) {
      points += 4;
      breakdown.prNonTipped = "4 / 9";
    } else {
      breakdown.prNonTipped = "0 / 9";
    }

    const prTipped = parseFloat(inputs.prAccuracyTipped);
    if (prTipped >= 120) {
      breakdown.prTipped = "0 / 9";
    } else if (prTipped >= 115) {
      points += 6;
      breakdown.prTipped = "6 / 9";
    } else if (prTipped >= 95) {
      points += 9;
      breakdown.prTipped = "9 / 9";
    } else if (prTipped >= 90) {
      points += 4;
      breakdown.prTipped = "4 / 9";
    } else {
      breakdown.prTipped = "0 / 9";
    }

    const ot = parseFloat(inputs.overtimeHours);
    const week = parseInt(inputs.weekNumber);
    const otProjected = week >= 1 && week <= 4 ? (ot / week) * 4 : ot;
    setProjectedOT(otProjected.toFixed(1));

    if (otProjected <= 49.9) {
      points += 13;
      breakdown.overtime = "13 / 13";
    } else if (otProjected <= 79.9) {
      points += 9;
      breakdown.overtime = "9 / 13";
    } else if (otProjected <= 129.9) {
      points += 4;
      breakdown.overtime = "4 / 13";
    } else {
      breakdown.overtime = "0 / 13";
    }

    setBreakdown(breakdown);
    setTotalPoints(points);

    if (points >= 44) setGrade("A");
    else if (points >= 34) setGrade("B");
    else if (points >= 21) setGrade("C");
    else if (points >= 11) setGrade("D");
    else setGrade("F");
  };

  const resetForm = () => {
    setInputs({
      foodCostDelta: "",
      operatingCostDelta: "",
      prAccuracyNonTipped: "",
      prAccuracyTipped: "",
      overtimeHours: "",
      weekNumber: "",
      daPTD: ""
    });
    setTotalPoints(null);
    setGrade("");
    setBreakdown({});
    setProjectedOT(null);
  };

  return (
    <div style={{ maxWidth: 600, margin: "0 auto", padding: 20 }}>
      <h2>P&amp;L Grade Calculator</h2>
      {[
        { label: "Food Cost +/- Target (%)", name: "foodCostDelta" },
        { label: "Operating Cost +/- Target (%)", name: "operatingCostDelta" },
        { label: "PR Accuracy Non-Tipped (%)", name: "prAccuracyNonTipped" },
        { label: "PR Accuracy Tipped (%)", name: "prAccuracyTipped" },
        { label: "Overtime Hours (PTD Through This Week)", name: "overtimeHours" },
        { label: "Week Number (1-4)", name: "weekNumber" },
        { label: "DA (Period-to-Date)", name: "daPTD" },
      ].map(({ label, name }) => (
        <div key={name} style={{ marginBottom: 12 }}>
          <label>{label}</label>
          <input
            type="text"
            name={name}
            value={inputs[name]}
            onChange={handleChange}
            style={{ width: "100%", padding: 8, marginTop: 4 }}
          />
        </div>
      ))}

      <button onClick={calculatePoints} style={{ padding: 10, marginRight: 10 }}>
        Calculate Grade
      </button>
      <button onClick={resetForm} style={{ padding: 10 }}>
        Reset
      </button>

      {totalPoints !== null && (
        <div style={{ marginTop: 20, padding: 10, border: "1px solid #ccc" }}>
          <h3>Category Breakdown (Earned / Max):</h3>
          <ul>
            <li>Food Cost: {breakdown.food}</li>
            <li>Operating Cost: {breakdown.operating}</li>
            <li>PR Accuracy Non-Tipped: {breakdown.prNonTipped}</li>
            <li>PR Accuracy Tipped: {breakdown.prTipped}</li>
            <li>Overtime: {breakdown.overtime}</li>
            {projectedOT && (
              <li>Projected OT (Week {inputs.weekNumber}): {projectedOT} hrs</li>
            )}
          </ul>

          <p><strong>Total Points:</strong> {totalPoints} / 53</p>
          <p><strong>Projected Grade:</strong> {grade}</p>

          {grade !== "A" && grade !== "B" && (
            <p style={{ color: "red", fontWeight: "bold" }}>
              Warning: Projected grade is below the Company Pay Plan threshold. Please review your metrics.
            </p>
          )}

          <hr />

          <h4>Grade Scale:</h4>
          <ul>
            <li>A = 44–53 pts</li>
            <li>B = 34–43 pts</li>
            <li>C = 21–33 pts</li>
            <li>D = 11–20 pts</li>
            <li>F = 0–10 pts</li>
          </ul>
        </div>
      )}
    </div>
  );
}
