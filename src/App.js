import { useState } from "react";

function CostOfWaitingComparison() {
  const [earlyStartAge, setEarlyStartAge] = useState(18);
  const [earlyStopAge, setEarlyStopAge] = useState(28);
  const [lateStartAge, setLateStartAge] = useState(28);
  const [retirementAge, setRetirementAge] = useState(65);
  const [monthlyAmount, setMonthlyAmount] = useState(200);
  const [interestRate, setInterestRate] = useState(7);

  function calculatePerson(startAge, stopAge, growUntilAge) {
    const monthlyRate = interestRate / 100 / 12;
    let balance = 0;
    let totalContributed = 0;
    const yearlyData = [];

    for (let age = startAge; age <= growUntilAge; age++) {
      yearlyData.push({
        age: age,
        balance: Math.round(balance),
        contributed: Math.round(totalContributed)
      });

      // Add contributions and interest for this year
      for (let month = 0; month < 12; month++) {
        if (age < stopAge) {
          balance += monthlyAmount;
          totalContributed += monthlyAmount;
        }
        balance *= (1 + monthlyRate);
      }
    }

    yearlyData.push({
      age: growUntilAge,
      balance: Math.round(balance),
      contributed: Math.round(totalContributed)
    });

    return {
      data: yearlyData,
      finalBalance: Math.round(balance),
      totalContributed: Math.round(totalContributed),
      yearsContributing: stopAge - startAge,
      interestEarned: Math.round(balance - totalContributed)
    };
  }

  const earlyPerson = calculatePerson(earlyStartAge, earlyStopAge, retirementAge);
  const latePerson = calculatePerson(lateStartAge, retirementAge, retirementAge);

  const maxBalance = Math.max(earlyPerson.finalBalance, latePerson.finalBalance);

  function formatMoney(amount) {
    return "$" + amount.toLocaleString();
  }

  function formatCompact(amount) {
    if (amount >= 1000000) {
      return "$" + (amount / 1000000).toFixed(1) + "M";
    } else if (amount >= 1000) {
      return "$" + (amount / 1000).toFixed(0) + "K";
    }
    return "$" + amount;
  }

  const earlyWins = earlyPerson.finalBalance > latePerson.finalBalance;
  const difference = Math.abs(earlyPerson.finalBalance - latePerson.finalBalance);

  return (
    <div style={{
      backgroundColor: "#1E293B",
      borderRadius: "12px",
      padding: "24px",
      marginTop: "24px"
    }}>
      <h2 style={{ marginBottom: "8px", fontSize: "22px", fontWeight: "700" }}>
        💡 The Cost of Waiting
      </h2>
      <p style={{ color: "#94A3B8", fontSize: "14px", marginBottom: "24px" }}>
        See why starting early beats investing more money later
      </p>

      {/* Controls */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, 1fr)",
        gap: "16px",
        marginBottom: "24px",
        padding: "16px",
        backgroundColor: "#0F172A",
        borderRadius: "8px"
      }}>
        <div>
          <label style={{ fontSize: "12px", color: "#64748B", display: "block", marginBottom: "4px" }}>
            Monthly Investment
          </label>
          <input
            type="range"
            min="50"
            max="500"
            step="25"
            value={monthlyAmount}
            onChange={(e) => setMonthlyAmount(Number(e.target.value))}
            style={{ width: "100%", cursor: "pointer" }}
          />
          <span style={{ color: "#22D3EE", fontWeight: "700" }}>{formatMoney(monthlyAmount)}/mo</span>
        </div>
        <div>
          <label style={{ fontSize: "12px", color: "#64748B", display: "block", marginBottom: "4px" }}>
            Interest Rate
          </label>
          <input
            type="range"
            min="4"
            max="12"
            step="0.5"
            value={interestRate}
            onChange={(e) => setInterestRate(Number(e.target.value))}
            style={{ width: "100%", cursor: "pointer" }}
          />
          <span style={{ color: "#22D3EE", fontWeight: "700" }}>{interestRate}%</span>
        </div>
      </div>

      {/* Two person comparison */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "16px",
        marginBottom: "24px"
      }}>
        {/* Early Starter */}
        <div style={{
          backgroundColor: "#0F172A",
          borderRadius: "12px",
          padding: "20px",
          border: earlyWins ? "2px solid #4ADE80" : "2px solid transparent"
        }}>
          <div style={{ 
            display: "flex", 
            alignItems: "center", 
            gap: "8px", 
            marginBottom: "16px" 
          }}>
            <span style={{ fontSize: "24px" }}>🐢</span>
            <div>
              <h3 style={{ margin: 0, fontSize: "16px", fontWeight: "600" }}>Early Starter</h3>
              <p style={{ margin: 0, fontSize: "12px", color: "#94A3B8" }}>
                Invests age {earlyStartAge}-{earlyStopAge}, then stops
              </p>
            </div>
          </div>
          
          <div style={{ marginBottom: "12px" }}>
            <p style={{ color: "#64748B", fontSize: "12px", margin: "0 0 2px 0" }}>Years Contributing</p>
            <p style={{ color: "#F8FAFC", fontSize: "20px", fontWeight: "700", margin: 0 }}>
              {earlyPerson.yearsContributing} years
            </p>
          </div>
          
          <div style={{ marginBottom: "12px" }}>
            <p style={{ color: "#64748B", fontSize: "12px", margin: "0 0 2px 0" }}>Total Contributed</p>
            <p style={{ color: "#22D3EE", fontSize: "20px", fontWeight: "700", margin: 0 }}>
              {formatMoney(earlyPerson.totalContributed)}
            </p>
          </div>
          
          <div style={{ marginBottom: "12px" }}>
            <p style={{ color: "#64748B", fontSize: "12px", margin: "0 0 2px 0" }}>Interest Earned</p>
            <p style={{ color: "#4ADE80", fontSize: "20px", fontWeight: "700", margin: 0 }}>
              {formatMoney(earlyPerson.interestEarned)}
            </p>
          </div>
          
          <div style={{ 
            paddingTop: "12px", 
            borderTop: "1px solid #334155" 
          }}>
            <p style={{ color: "#64748B", fontSize: "12px", margin: "0 0 2px 0" }}>Balance at {retirementAge}</p>
            <p style={{ color: "#F8FAFC", fontSize: "28px", fontWeight: "700", margin: 0 }}>
              {formatMoney(earlyPerson.finalBalance)}
            </p>
          </div>
        </div>

        {/* Late Starter */}
        <div style={{
          backgroundColor: "#0F172A",
          borderRadius: "12px",
          padding: "20px",
          border: !earlyWins ? "2px solid #4ADE80" : "2px solid transparent"
        }}>
          <div style={{ 
            display: "flex", 
            alignItems: "center", 
            gap: "8px", 
            marginBottom: "16px" 
          }}>
            <span style={{ fontSize: "24px" }}>🐇</span>
            <div>
              <h3 style={{ margin: 0, fontSize: "16px", fontWeight: "600" }}>Late Starter</h3>
              <p style={{ margin: 0, fontSize: "12px", color: "#94A3B8" }}>
                Invests age {lateStartAge}-{retirementAge}, never stops
              </p>
            </div>
          </div>
          
          <div style={{ marginBottom: "12px" }}>
            <p style={{ color: "#64748B", fontSize: "12px", margin: "0 0 2px 0" }}>Years Contributing</p>
            <p style={{ color: "#F8FAFC", fontSize: "20px", fontWeight: "700", margin: 0 }}>
              {latePerson.yearsContributing} years
            </p>
          </div>
          
          <div style={{ marginBottom: "12px" }}>
            <p style={{ color: "#64748B", fontSize: "12px", margin: "0 0 2px 0" }}>Total Contributed</p>
            <p style={{ color: "#22D3EE", fontSize: "20px", fontWeight: "700", margin: 0 }}>
              {formatMoney(latePerson.totalContributed)}
            </p>
          </div>
          
          <div style={{ marginBottom: "12px" }}>
            <p style={{ color: "#64748B", fontSize: "12px", margin: "0 0 2px 0" }}>Interest Earned</p>
            <p style={{ color: "#4ADE80", fontSize: "20px", fontWeight: "700", margin: 0 }}>
              {formatMoney(latePerson.interestEarned)}
            </p>
          </div>
          
          <div style={{ 
            paddingTop: "12px", 
            borderTop: "1px solid #334155" 
          }}>
            <p style={{ color: "#64748B", fontSize: "12px", margin: "0 0 2px 0" }}>Balance at {retirementAge}</p>
            <p style={{ color: "#F8FAFC", fontSize: "28px", fontWeight: "700", margin: 0 }}>
              {formatMoney(latePerson.finalBalance)}
            </p>
          </div>
        </div>
      </div>

      {/* Visual comparison bars */}
      <div style={{
        backgroundColor: "#0F172A",
        borderRadius: "8px",
        padding: "16px",
        marginBottom: "24px"
      }}>
        <p style={{ color: "#94A3B8", fontSize: "12px", marginBottom: "12px" }}>Balance Comparison at Age {retirementAge}</p>
        
        <div style={{ marginBottom: "12px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
            <span style={{ fontSize: "14px" }}>🐢 Early Starter</span>
            <span style={{ fontSize: "14px", fontWeight: "600" }}>{formatMoney(earlyPerson.finalBalance)}</span>
          </div>
          <div style={{ height: "24px", backgroundColor: "#334155", borderRadius: "4px", overflow: "hidden" }}>
            <div style={{
              height: "100%",
              width: `${(earlyPerson.finalBalance / maxBalance) * 100}%`,
              backgroundColor: "#4ADE80",
              borderRadius: "4px",
              transition: "width 0.5s ease"
            }} />
          </div>
        </div>
        
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
            <span style={{ fontSize: "14px" }}>🐇 Late Starter</span>
            <span style={{ fontSize: "14px", fontWeight: "600" }}>{formatMoney(latePerson.finalBalance)}</span>
          </div>
          <div style={{ height: "24px", backgroundColor: "#334155", borderRadius: "4px", overflow: "hidden" }}>
            <div style={{
              height: "100%",
              width: `${(latePerson.finalBalance / maxBalance) * 100}%`,
              backgroundColor: "#F59E0B",
              borderRadius: "4px",
              transition: "width 0.5s ease"
            }} />
          </div>
        </div>
      </div>

      {/* The lesson */}
      <div style={{
        padding: "20px",
        backgroundColor: earlyWins ? "#064E3B" : "#78350F",
        borderRadius: "8px",
        borderLeft: `4px solid ${earlyWins ? "#4ADE80" : "#F59E0B"}`
      }}>
        {earlyWins ? (
          <div>
            <p style={{ fontSize: "18px", fontWeight: "700", color: "#A7F3D0", marginBottom: "8px" }}>
              🐢 The Early Starter wins by {formatMoney(difference)}!
            </p>
            <p style={{ fontSize: "14px", color: "#D1FAE5", lineHeight: "1.6", margin: 0 }}>
              Despite investing for only <strong>{earlyPerson.yearsContributing} years</strong> and contributing 
              just <strong>{formatMoney(earlyPerson.totalContributed)}</strong>, the Early Starter beats the Late Starter 
              who invested for <strong>{latePerson.yearsContributing} years</strong> and put in <strong>{formatMoney(latePerson.totalContributed)}</strong>.
              <br /><br />
              <strong>The lesson:</strong> Time in the market beats money in the market. Start now, even with small amounts.
            </p>
          </div>
        ) : (
          <div>
            <p style={{ fontSize: "18px", fontWeight: "700", color: "#FDE68A", marginBottom: "8px" }}>
              🐇 The Late Starter wins by {formatMoney(difference)}
            </p>
            <p style={{ fontSize: "14px", color: "#FEF3C7", lineHeight: "1.6", margin: 0 }}>
              In this scenario, the Late Starter's longer contribution period overcame the early start advantage.
              But try adjusting the sliders — in most realistic scenarios, starting early wins even with less money invested.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function App() {
  const [startingAmount, setStartingAmount] = useState(100);
  const [monthlyContribution, setMonthlyContribution] = useState(50);
  const [interestRate, setInterestRate] = useState(7);
  const [years, setYears] = useState(30);

  // Calculate growth data for each year
  function calculateGrowth() {
    const data = [];
    let balance = startingAmount;
    let totalContributions = startingAmount;
    let totalInterest = 0;
    const monthlyRate = interestRate / 100 / 12;

    for (let year = 0; year <= years; year++) {
      // Track interest earned just this year
      let yearlyInterest = 0;
      
      if (year === 0) {
        data.push({
          year: year,
          balance: Math.round(balance),
          contributions: Math.round(totalContributions),
          totalInterest: 0,
          yearlyInterest: 0
        });
      } else {
        // Calculate this year (12 months of growth and contributions)
        for (let month = 0; month < 12; month++) {
          const interestThisMonth = balance * monthlyRate;
          yearlyInterest += interestThisMonth;
          totalInterest += interestThisMonth;
          balance = balance + interestThisMonth + monthlyContribution;
          totalContributions += monthlyContribution;
        }
        
        data.push({
          year: year,
          balance: Math.round(balance),
          contributions: Math.round(totalContributions),
          totalInterest: Math.round(totalInterest),
          yearlyInterest: Math.round(yearlyInterest)
        });
      }
    }
    return data;
  }

  const data = calculateGrowth();
  const finalData = data[data.length - 1];
  const maxBalance = finalData.balance;
  const maxYearlyInterest = Math.max(...data.map(d => d.yearlyInterest));

  // Format number as currency
  function formatMoney(amount) {
    return "$" + amount.toLocaleString();
  }
  
  // Format compact for bar labels
  function formatCompact(amount) {
    if (amount >= 1000000) {
      return "$" + (amount / 1000000).toFixed(1) + "M";
    } else if (amount >= 1000) {
      return "$" + (amount / 1000).toFixed(0) + "K";
    }
    return "$" + amount;
  }

  return (
    <div style={{
      minHeight: "100vh",
      backgroundColor: "#0F172A",
      color: "#F8FAFC",
      padding: "20px",
      fontFamily: "system-ui, -apple-system, sans-serif"
    }}>
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        
        <h1 style={{ 
          textAlign: "center", 
          marginBottom: "8px",
          fontSize: "28px",
          fontWeight: "700"
        }}>
          Compound Interest Visualizer
        </h1>
        <p style={{ 
          textAlign: "center", 
          color: "#94A3B8", 
          marginBottom: "32px",
          fontSize: "16px"
        }}>
          See how your money grows over time
        </p>

        {/* Sliders */}
        <div style={{
          backgroundColor: "#1E293B",
          borderRadius: "12px",
          padding: "24px",
          marginBottom: "24px"
        }}>
          
          {/* Starting Amount */}
          <div style={{ marginBottom: "24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
              <label style={{ fontWeight: "500" }}>Starting Amount</label>
              <span style={{ color: "#22D3EE", fontWeight: "700", fontSize: "18px" }}>
                {formatMoney(startingAmount)}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="10000"
              step="100"
              value={startingAmount}
              onChange={(e) => setStartingAmount(Number(e.target.value))}
              style={{ width: "100%", cursor: "pointer" }}
            />
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "#64748B" }}>
              <span>$0</span>
              <span>$10,000</span>
            </div>
          </div>

          {/* Monthly Contribution */}
          <div style={{ marginBottom: "24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
              <label style={{ fontWeight: "500" }}>Monthly Contribution</label>
              <span style={{ color: "#22D3EE", fontWeight: "700", fontSize: "18px" }}>
                {formatMoney(monthlyContribution)}/mo
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="500"
              step="10"
              value={monthlyContribution}
              onChange={(e) => setMonthlyContribution(Number(e.target.value))}
              style={{ width: "100%", cursor: "pointer" }}
            />
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "#64748B" }}>
              <span>$0</span>
              <span>$500</span>
            </div>
          </div>

          {/* Interest Rate */}
          <div style={{ marginBottom: "24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
              <label style={{ fontWeight: "500" }}>Annual Interest Rate</label>
              <span style={{ color: "#22D3EE", fontWeight: "700", fontSize: "18px" }}>
                {interestRate}%
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="15"
              step="0.5"
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              style={{ width: "100%", cursor: "pointer" }}
            />
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "#64748B" }}>
              <span>1%</span>
              <span>15%</span>
            </div>
          </div>

          {/* Years */}
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
              <label style={{ fontWeight: "500" }}>Time Period</label>
              <span style={{ color: "#22D3EE", fontWeight: "700", fontSize: "18px" }}>
                {years} years
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="50"
              step="1"
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              style={{ width: "100%", cursor: "pointer" }}
            />
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "#64748B" }}>
              <span>1 year</span>
              <span>50 years</span>
            </div>
          </div>
        </div>

        {/* Results Summary */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "16px",
          marginBottom: "24px"
        }}>
          <div style={{
            backgroundColor: "#1E293B",
            borderRadius: "12px",
            padding: "20px",
            textAlign: "center"
          }}>
            <p style={{ color: "#94A3B8", fontSize: "14px", marginBottom: "4px" }}>Total Contributions</p>
            <p style={{ color: "#22D3EE", fontSize: "24px", fontWeight: "700" }}>
              {formatMoney(finalData.contributions)}
            </p>
          </div>
          <div style={{
            backgroundColor: "#1E293B",
            borderRadius: "12px",
            padding: "20px",
            textAlign: "center"
          }}>
            <p style={{ color: "#94A3B8", fontSize: "14px", marginBottom: "4px" }}>Interest Earned</p>
            <p style={{ color: "#4ADE80", fontSize: "24px", fontWeight: "700" }}>
              {formatMoney(finalData.totalInterest)}
            </p>
          </div>
          <div style={{
            backgroundColor: "#1E293B",
            borderRadius: "12px",
            padding: "20px",
            textAlign: "center"
          }}>
            <p style={{ color: "#94A3B8", fontSize: "14px", marginBottom: "4px" }}>Final Balance</p>
            <p style={{ color: "#F8FAFC", fontSize: "24px", fontWeight: "700" }}>
              {formatMoney(finalData.balance)}
            </p>
          </div>
        </div>

        {/* Chart */}
        <div style={{
          backgroundColor: "#1E293B",
          borderRadius: "12px",
          padding: "24px"
        }}>
          <h2 style={{ marginBottom: "8px", fontSize: "18px", fontWeight: "600" }}>
            Growth Over Time
          </h2>
          <p style={{ color: "#94A3B8", fontSize: "14px", marginBottom: "20px" }}>
            Your contributions (cyan) vs interest earned (green)
          </p>
          
          {/* Bar Chart */}
          <div style={{ 
            display: "flex", 
            alignItems: "flex-end", 
            gap: "4px", 
            height: "300px",
            borderBottom: "2px solid #334155",
            paddingBottom: "8px",
            marginBottom: "8px"
          }}>
            {data.map((point, index) => {
              const contributionHeight = (point.contributions / maxBalance) * 100;
              const interestHeight = (point.totalInterest / maxBalance) * 100;
              const showLabels = years <= 15 || index % Math.ceil(years / 15) === 0 || index === data.length - 1;
              
              return (
                <div
                  key={point.year}
                  style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "flex-end",
                    height: "100%",
                    position: "relative"
                  }}
                  title={`Year ${point.year}: ${formatMoney(point.balance)}`}
                >
                  {/* Interest portion (top) */}
                  <div style={{
                    height: `${interestHeight}%`,
                    backgroundColor: "#4ADE80",
                    borderRadius: "2px 2px 0 0",
                    minHeight: point.totalInterest > 0 ? "1px" : "0",
                    position: "relative",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                  }}>
                    {showLabels && interestHeight > 8 && (
                      <span style={{
                        fontSize: "9px",
                        fontWeight: "600",
                        color: "#064E3B",
                        writingMode: years > 20 ? "vertical-rl" : "horizontal-tb",
                        textOrientation: "mixed",
                        transform: years > 20 ? "rotate(180deg)" : "none"
                      }}>
                        {formatCompact(point.totalInterest)}
                      </span>
                    )}
                  </div>
                  {/* Contribution portion (bottom) */}
                  <div style={{
                    height: `${contributionHeight}%`,
                    backgroundColor: "#22D3EE",
                    minHeight: point.contributions > 0 ? "1px" : "0",
                    position: "relative",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                  }}>
                    {showLabels && contributionHeight > 8 && (
                      <span style={{
                        fontSize: "9px",
                        fontWeight: "600",
                        color: "#164E63",
                        writingMode: years > 20 ? "vertical-rl" : "horizontal-tb",
                        textOrientation: "mixed",
                        transform: years > 20 ? "rotate(180deg)" : "none"
                      }}>
                        {formatCompact(point.contributions)}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          
          {/* X-axis labels */}
          <div style={{ 
            display: "flex", 
            justifyContent: "space-between",
            fontSize: "12px",
            color: "#64748B"
          }}>
            <span>Year 0</span>
            <span>Year {Math.round(years / 2)}</span>
            <span>Year {years}</span>
          </div>

          {/* Legend */}
          <div style={{ 
            display: "flex", 
            justifyContent: "center", 
            gap: "24px", 
            marginTop: "16px",
            fontSize: "14px"
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div style={{ width: "16px", height: "16px", backgroundColor: "#22D3EE", borderRadius: "4px" }} />
              <span style={{ color: "#94A3B8" }}>Your Contributions</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div style={{ width: "16px", height: "16px", backgroundColor: "#4ADE80", borderRadius: "4px" }} />
              <span style={{ color: "#94A3B8" }}>Interest Earned</span>
            </div>
          </div>
        </div>

        {/* Yearly Interest Chart */}
        <div style={{
          backgroundColor: "#1E293B",
          borderRadius: "12px",
          padding: "24px",
          marginTop: "24px"
        }}>
          <h2 style={{ marginBottom: "8px", fontSize: "18px", fontWeight: "600" }}>
            Interest Earned Each Year
          </h2>
          <p style={{ color: "#94A3B8", fontSize: "14px", marginBottom: "20px" }}>
            Watch how the yearly interest accelerates — especially after year 20
          </p>
          
          {/* Bar Chart - Yearly Interest */}
          <div style={{ 
            display: "flex", 
            alignItems: "flex-end", 
            gap: "4px", 
            height: "250px",
            borderBottom: "2px solid #334155",
            paddingBottom: "8px",
            marginBottom: "8px"
          }}>
            {data.map((point, index) => {
              const height = maxYearlyInterest > 0 ? (point.yearlyInterest / maxYearlyInterest) * 100 : 0;
              const showLabel = years <= 15 || index % Math.ceil(years / 15) === 0 || index === data.length - 1;
              
              return (
                <div
                  key={point.year}
                  style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "flex-end",
                    height: "100%",
                    position: "relative"
                  }}
                  title={`Year ${point.year}: ${formatMoney(point.yearlyInterest)} interest earned`}
                >
                  <div style={{
                    height: `${height}%`,
                    backgroundColor: "#4ADE80",
                    borderRadius: "2px 2px 0 0",
                    minHeight: point.yearlyInterest > 0 ? "2px" : "0",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                  }}>
                    {showLabel && height > 10 && (
                      <span style={{
                        fontSize: "9px",
                        fontWeight: "600",
                        color: "#064E3B",
                        writingMode: years > 20 ? "vertical-rl" : "horizontal-tb",
                        textOrientation: "mixed",
                        transform: years > 20 ? "rotate(180deg)" : "none"
                      }}>
                        {formatCompact(point.yearlyInterest)}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          
          {/* X-axis labels */}
          <div style={{ 
            display: "flex", 
            justifyContent: "space-between",
            fontSize: "12px",
            color: "#64748B"
          }}>
            <span>Year 0</span>
            <span>Year {Math.round(years / 2)}</span>
            <span>Year {years}</span>
          </div>

          {/* Yearly interest comparison */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "12px",
            marginTop: "20px",
            padding: "16px",
            backgroundColor: "#0F172A",
            borderRadius: "8px"
          }}>
            <div style={{ textAlign: "center" }}>
              <p style={{ color: "#64748B", fontSize: "12px", marginBottom: "4px" }}>Year 1</p>
              <p style={{ color: "#4ADE80", fontSize: "18px", fontWeight: "700" }}>
                {formatMoney(data[1]?.yearlyInterest || 0)}
              </p>
            </div>
            <div style={{ textAlign: "center" }}>
              <p style={{ color: "#64748B", fontSize: "12px", marginBottom: "4px" }}>Year {Math.round(years / 2)}</p>
              <p style={{ color: "#4ADE80", fontSize: "18px", fontWeight: "700" }}>
                {formatMoney(data[Math.round(years / 2)]?.yearlyInterest || 0)}
              </p>
            </div>
            <div style={{ textAlign: "center" }}>
              <p style={{ color: "#64748B", fontSize: "12px", marginBottom: "4px" }}>Year {years}</p>
              <p style={{ color: "#4ADE80", fontSize: "18px", fontWeight: "700" }}>
                {formatMoney(finalData.yearlyInterest)}
              </p>
            </div>
          </div>
          
          {/* Multiplier insight */}
          {data[1]?.yearlyInterest > 0 && (
            <div style={{
              marginTop: "16px",
              padding: "12px 16px",
              backgroundColor: "#064E3B",
              borderRadius: "8px",
              textAlign: "center"
            }}>
              <p style={{ fontSize: "14px", color: "#A7F3D0" }}>
                By year {years}, you earn <strong>{Math.round(finalData.yearlyInterest / data[1].yearlyInterest)}x more interest per year</strong> than in year 1
              </p>
            </div>
          )}
        </div>

        {/* Cost of Waiting Comparison */}
        <CostOfWaitingComparison />

        {/* Insight */}
        <div style={{
          backgroundColor: "#1E293B",
          borderRadius: "12px",
          padding: "20px",
          marginTop: "24px",
          borderLeft: "4px solid #4ADE80"
        }}>
          <p style={{ fontSize: "16px", lineHeight: "1.6" }}>
            💡 <strong>The power of compound interest:</strong> You put in {formatMoney(finalData.contributions)}, 
            but you end up with {formatMoney(finalData.balance)}. 
            That's {formatMoney(finalData.totalInterest)} in <em>free money</em> — 
            {finalData.contributions > 0 ? ` ${Math.round((finalData.totalInterest / finalData.contributions) * 100)}% more than you contributed!` : " just from interest!"}
          </p>
        </div>

      </div>
    </div>
  );
}

export default App;