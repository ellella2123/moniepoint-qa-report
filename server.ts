import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Mock API for the QA Report Data
  app.get("/api/report-data", (req, res) => {
    res.json({
      summary: {
        problemAreas: 4,
        testCases: 26,
        defectsFound: 13,
        passRate: 4,
        standard: "IEEE 829",
        date: "March 2026"
      },
      problemAreas: [
        {
          id: 1,
          title: "Frequent Failed Transactions",
          description: "Debit-no-credit loops, duplicate debits, silent timeouts, and broken retry logic causing direct financial harm to customers.",
          icon: "Bug",
          color: "red"
        },
        {
          id: 2,
          title: "Fragmented Payment Channels",
          description: "POS, USSD, app, and card channels operate in silos — inconsistent balance updates, missing USSD history in app, no unified ledger view.",
          icon: "Layers",
          color: "blue"
        },
        {
          id: 3,
          title: "Poor Low-Network Experience",
          description: "App crashes on offline launch, no transaction queue, missing SMS OTP fallback, and 20+ second load times on 2G networks.",
          icon: "WifiOff",
          color: "orange"
        },
        {
          id: 4,
          title: "No Clear Refund or Support Path",
          description: "No automated reversal engine, zero dispute tracking, 48+ hour SLA breach, no contextual dispute CTA on transaction screens.",
          icon: "Headphones",
          color: "purple"
        }
      ],
      testCases: [
        // Problem 1
        { id: "TC-01", area: 1, scenario: "Debit without credit", expected: "Debit reversed in 5 mins", actual: "No reversal after 30 mins", status: "FAIL", severity: "Critical" },
        { id: "TC-02", area: 1, scenario: "Duplicate prevention", expected: "Second request rejected", actual: "Both debited – double charge", status: "FAIL", severity: "Critical" },
        { id: "TC-03", area: 1, scenario: "Timeout handling", expected: "Friendly timeout; no debit", actual: "App hangs; silent debit occurs", status: "FAIL", severity: "Critical" },
        { id: "TC-04", area: 1, scenario: "Retry NIP logic", expected: "Retry re-initiates correctly", actual: "Retry creates new TX ID; dupe risk", status: "PARTIAL", severity: "High" },
        { id: "TC-05", area: 1, scenario: "Idempotency key", expected: "One transaction only", actual: "Two ledger entries created", status: "FAIL", severity: "Critical" },
        { id: "TC-06", area: 1, scenario: "Balance post-failure", expected: "Balance reflects failed state", actual: "Deducted amount shown temporarily", status: "PARTIAL", severity: "High" },
        { id: "TC-07", area: 1, scenario: "Status polling", expected: "Real-time status returned", actual: "Stale Pending shown 10+ mins", status: "FAIL", severity: "High" },
        // Problem 2
        { id: "TC-08", area: 2, scenario: "Cross-channel balance sync", expected: "Balance updates in <30 sec", actual: "Old amount shown for 5+ mins", status: "FAIL", severity: "High" },
        { id: "TC-09", area: 2, scenario: "USSD in app history", expected: "USSD TX listed in app history", actual: "USSD absent from app ledger", status: "FAIL", severity: "High" },
        { id: "TC-10", area: 2, scenario: "Unified transaction history", expected: "All 3 channels in one list", actual: "Each channel shows own TX only", status: "FAIL", severity: "Medium" },
        { id: "TC-11", area: 2, scenario: "Consistent error messages", expected: "Consistent error format", actual: "Varied messages per channel", status: "FAIL", severity: "Medium" },
        { id: "TC-12", area: 2, scenario: "Card payment to wallet", expected: "Wallet credited instantly", actual: "5–10 min delay; no notification", status: "PARTIAL", severity: "Medium" },
        { id: "TC-13", area: 2, scenario: "NIP via USSD confirmation", expected: "NIP confirms via SMS", actual: "NIP initiates; no confirmation SMS", status: "FAIL", severity: "High" },
        // Problem 3
        { id: "TC-14", area: 3, scenario: "App launch on 2G", expected: "Core screens load in <8 sec", actual: "Blank screen for 20+ seconds", status: "FAIL", severity: "High" },
        { id: "TC-15", area: 3, scenario: "Offline mode display", expected: "Offline notice + cached balance", actual: "App crashes on offline launch", status: "FAIL", severity: "Critical" },
        { id: "TC-16", area: 3, scenario: "Offline TX queue", expected: "Transfer queued; sent on reconnect", actual: "No queue; transfer silently lost", status: "FAIL", severity: "Critical" },
        { id: "TC-17", area: 3, scenario: "Image optimisation", expected: "Assets degrade gracefully on 3G", actual: "Full-res assets cause timeout", status: "FAIL", severity: "Medium" },
        { id: "TC-18", area: 3, scenario: "API timeout feedback", expected: "Graceful timeout with retry option", actual: "Indefinite spinner; no feedback", status: "FAIL", severity: "High" },
        { id: "TC-19", area: 3, scenario: "Low-data mode setting", expected: "Data saver option exists & works", actual: "No data saver option in settings", status: "FAIL", severity: "Medium" },
        { id: "TC-20", area: 3, scenario: "SMS OTP fallback", expected: "SMS OTP sent when push fails", actual: "OTP push only; user locked out", status: "FAIL", severity: "Critical" },
        // Problem 4
        { id: "TC-21", area: 4, scenario: "Dispute from TX screen", expected: "Option visible within 1 tap", actual: "Must navigate to Help menu", status: "FAIL", severity: "High" },
        { id: "TC-22", area: 4, scenario: "Auto-refund trigger", expected: "Auto-refund within 24 hours", actual: "Manual request only; no automation", status: "FAIL", severity: "Critical" },
        { id: "TC-23", area: 4, scenario: "Dispute acknowledgement", expected: "Acknowledgement in 2 hours", actual: "Zero acknowledgement after 48 hrs", status: "FAIL", severity: "Critical" },
        { id: "TC-24", area: 4, scenario: "In-app live chat", expected: "Agent responds in <5 minutes", actual: "Chat unavailable; email only", status: "FAIL", severity: "High" },
        { id: "TC-25", area: 4, scenario: "Dispute status tracking", expected: "Real-time status in app", actual: "No dispute tracking feature exists", status: "FAIL", severity: "High" },
        { id: "TC-26", area: 4, scenario: "Refund confirmation notif", expected: "Push + in-app alert sent", actual: "Notification received as expected", status: "PASS", severity: "Medium" }
      ],
      defects: [
        { id: "D-001", area: "Transactions", title: "Debit-No-Credit Loop", description: "reversal does not auto-trigger", severity: "Critical" },
        { id: "D-002", area: "Transactions", title: "Duplicate Debit on Retry", description: "history retry creates second charge", severity: "Critical" },
        { id: "D-003", area: "Transactions", title: "Silent Debit on Timeout", description: "debit processes despite UI timeout", severity: "Critical" },
        { id: "D-004", area: "Transactions", title: "Idempotency Breach", description: "same key produces two ledger entries", severity: "Critical" },
        { id: "D-005", area: "Channels", title: "Cross-Channel Balance Lag", description: "POS debit not reflected for 5+ mins", severity: "High" },
        { id: "D-006", area: "Channels", title: "USSD Transactions Missing in App", description: "absent from mobile ledger", severity: "High" },
        { id: "D-007", area: "Network", title: "App Crash on Offline Launch", description: "crashes without network at start", severity: "Critical" },
        { id: "D-008", area: "Network", title: "No Offline Transaction Queue", description: "transfers silently discarded", severity: "Critical" },
        { id: "D-009", area: "Network", title: "No SMS OTP Fallback", description: "push failure locks out user entirely", severity: "Critical" },
        { id: "D-010", area: "Support", title: "No Contextual Dispute CTA", description: "must navigate to Help menu", severity: "High" },
        { id: "D-011", area: "Support", title: "No Automated Refund Engine", description: "failed+debited needs manual request", severity: "Critical" },
        { id: "D-012", area: "Support", title: "Dispute SLA Breach (48h+)", description: "zero acknowledgement after 48 hours", severity: "Critical" },
        { id: "D-013", area: "Support", title: "No Dispute Status Tracking", description: "no in-app tracking feature exists", severity: "High" }
      ],
      roadmap: {
        p0: [
          { id: "P1", title: "Idempotency Engine", effort: "2 weeks", impact: "Zero duplicate debits in 30 days" },
          { id: "P2", title: "Automated Reversal Engine", effort: "4 weeks", impact: "100% failed+debited TX reversed in 5 mins" },
          { id: "P3", title: "Offline Crash Fix", effort: "1 week", impact: "Zero crash-on-launch in offline mode" },
          { id: "P4", title: "SMS OTP Fallback", effort: "1 week", impact: "OTP delivery success >99.5% all network types" },
          { id: "P5", title: "Dispute Auto-Acknowledgement", effort: "1 week", impact: "100% disputes acknowledged in 15 minutes" }
        ],
        p1: [
          { id: "P1.1", title: "Saga Transaction Management", effort: "6 weeks", impact: "Transaction failure rate reduced 80%" },
          { id: "P1.2", title: "Cross-Channel Event Bus", effort: "5 weeks", impact: "Balance lag <30 secs for 99% of TX" },
          { id: "P1.3", title: "Contextual Dispute Button", effort: "1 week", impact: "Dispute initiation: 8 taps -> 2 taps" },
          { id: "P1.4", title: "Offline Transaction Queue", effort: "3 weeks", impact: "Zero silently lost offline transactions" },
          { id: "P1.5", title: "Unified Transaction History", effort: "3 weeks", impact: "100% USSD and POS TX visible in app" }
        ],
        p2: [
          { id: "P2.1", title: "Low-Data Mode", effort: "2 weeks", impact: "Data consumption reduced 60% in low-data mode" },
          { id: "P2.2", title: "Dispute Status Tracker", effort: "3 weeks", impact: "Zero inbound dispute-status support calls" },
          { id: "P2.3", title: "CDN & Asset Optimisation", effort: "2 weeks", impact: "App load on 3G: 20s -> under 6s" },
          { id: "P2.4", title: "Standardised Error Codes", effort: "2 weeks", impact: "Error consistency score >95% all channels" },
          { id: "P2.5", title: "In-App Live Chat", effort: "6 weeks", impact: "First response <5 minutes in operating hours" }
        ]
      }
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
