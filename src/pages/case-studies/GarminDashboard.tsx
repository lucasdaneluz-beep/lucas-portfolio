import { useEffect } from "react";
import MonolithCaseLayout from "@/components/MonolithCaseLayout";

const GarminDashboard = () => {
  useEffect(() => {
    document.title = "Garmin Dashboard — My Stats, Easier to Find | Lucas Daneluz";
    return () => { document.title = "Lucas Daneluz – PM Portfolio"; };
  }, []);

  const shotStyle: React.CSSProperties = {
    width: "100%",
    display: "block",
    borderRadius: 14,
    border: "1px solid var(--rule)",
    background: "var(--bg-2)",
  };

  const captionStyle: React.CSSProperties = { fontSize: 11, color: "var(--ink-mute)", marginTop: 12, lineHeight: 1.5 };

  return (
    <MonolithCaseLayout
      title="Garmin Dashboard — My Stats, Easier to Find"
      lede="Getting to my own data in Garmin meant hunting and scrolling, so I made a dashboard around what I check."
      focus="Personal Build · Navigation · Data Visualisation"
      metric="Live"
      tags={["Side Project", "Supabase", "AI-built"]}
    >
      <h3>The itch</h3>
      <p>I wanted better visibility of steps, calories, sleep and Body Battery. In Garmin, reaching what I wanted took one click into a confusing part of the app, then scrolling down.</p>

      <h3>What I changed</h3>
      <p>In my version, it's one click on a strip at the bottom of the screen. The number of clicks is the same, but I no longer have to hunt or scroll for it.</p>

      <div className="cs-cards three" style={{ margin: "40px 0 12px" }}>
        <div className="cs-card">
          <div className="cs-card-title">Sleep</div>
          <img src="/garmin-dashboard/sleep.png" alt="Sleep screen showing total sleep, sleep score and time in bed" loading="lazy" decoding="async" style={shotStyle} />
          <p style={captionStyle}>Last night at a glance.</p>
        </div>
        <div className="cs-card">
          <div className="cs-card-title">Body Battery</div>
          <img src="/garmin-dashboard/bb.png" alt="Body Battery screen showing charged and drained gauges and a 28-day chart" loading="lazy" decoding="async" style={shotStyle} />
          <p style={captionStyle}>Charged and drained for the latest night.</p>
        </div>
        <div className="cs-card">
          <div className="cs-card-title">Steps</div>
          <img src="/garmin-dashboard/steps.png" alt="Steps screen showing today so far, the latest full day and a daily chart" loading="lazy" decoding="async" style={shotStyle} />
          <p style={captionStyle}>Today so far beside the latest full day.</p>
        </div>
      </div>
      <p style={captionStyle}>Screenshots use made-up example data.</p>

      <h3>How I built it</h3>
      <p>I set out what I needed, and AI wrote the code, both for the first version and for the later speed work.</p>

      <h3>The snag</h3>
      <p>Refreshing the dashboard took about 40 seconds. Working with Claude Code, an AI coding tool, I timed each part and found that most of the wait came from collecting health data one night at a time. Now the first refresh each week collects all 28 days. After that, each refresh only collects the last 3 days of sleep, heart rate variability and breathing data.</p>

      <h3>Outcome</h3>
      <p>The outcome is that it improved UI visibility for me.</p>
    </MonolithCaseLayout>
  );
};

export default GarminDashboard;
