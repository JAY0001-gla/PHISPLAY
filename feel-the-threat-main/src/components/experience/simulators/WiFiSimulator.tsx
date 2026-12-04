import { useState, useEffect, useMemo } from "react";
import {
  Wifi,
  Lock,
  Unlock,
  Eye,
  Globe,
  ChevronRight,
  Terminal,
  RefreshCw,
  AlertTriangle,
  Clock,
} from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  slug: string;
  onInteract: () => void;
  revealMode?: boolean;
};

export function WiFiSimulator({ slug, onInteract, revealMode }: Props) {
  if (slug === "wifi-otp-intercept") {
    return <WiFiOtpIntercept onInteract={onInteract} revealMode={revealMode} />;
  }

  return <StandardWiFiSimulator slug={slug} onInteract={onInteract} revealMode={revealMode} />;
}

/* ==================== Standard WiFi Simulator (Evil Twin / Cafe MITM) ==================== */
function StandardWiFiSimulator({
  slug,
  onInteract,
  revealMode,
}: {
  slug: string;
  onInteract: () => void;
  revealMode?: boolean;
}) {
  const [step, setStep] = useState<"list" | "portal" | "wireshark">("list");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");

  useEffect(() => {
    if (revealMode) {
      setStep("wireshark");
    }
  }, [revealMode]);

  const handlePortalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && pass) {
      setStep("wireshark");
    }
  };

  return (
    <div className="mx-auto max-w-2xl rounded-none border-[3px] border-black bg-surface overflow-hidden shadow-[6px_6px_0px_#000] text-left">
      {/* OS Bar */}
      <div className="bg-surface-2 px-4 py-2 border-b border-border flex items-center justify-between text-xs text-zinc-400 select-none font-mono">
        <div className="flex items-center gap-2">
          <Wifi className="size-4" />
          <span>Network Management Console</span>
        </div>
        <span>Connected: {step === "list" ? "Disconnected" : "Free_Airport_WiFi"}</span>
      </div>

      {step === "list" && (
        <div className="p-6 bg-zinc-950 min-h-[380px] flex flex-col justify-center items-center animate-fade-in">
          <div className="max-w-md w-full space-y-4">
            <div>
              <h3 className="font-display text-2xl text-white font-semibold">
                Select Wireless Network
              </h3>
              <p className="text-xs text-zinc-500 font-hand text-base">
                Your mobile data is weak at the gate. Connect to local terminal hotspots.
              </p>
            </div>

            <div className="space-y-2 border border-zinc-800 rounded-xl p-3 bg-zinc-900/20">
              {/* Network 1 */}
              <div className="flex items-center justify-between p-3 rounded-lg border border-zinc-800 bg-zinc-900/40 opacity-70 text-zinc-500">
                <div className="flex items-center gap-3">
                  <Wifi className="size-4 text-zinc-500" />
                  <div>
                    <p className="font-bold text-xs">Airport_Secure_Enterprise</p>
                    <p className="text-[9px]">Requires 802.1X Certificate Auth</p>
                  </div>
                </div>
                <Lock className="size-3.5" />
              </div>

              {/* Network 2 (Trap) */}
              <div
                onClick={() => setStep("portal")}
                className="flex items-center justify-between p-3 rounded-lg border border-accent/30 bg-accent/5 hover:bg-accent/10 transition-colors cursor-pointer text-white animate-pulse"
              >
                <div className="flex items-center gap-3">
                  <Wifi className="size-4 text-accent" />
                  <div>
                    <p className="font-bold text-xs">Free_Airport_WiFi_HighSpeed</p>
                    <p className="text-[9px] text-zinc-400">Unsecured Network · Open Access</p>
                  </div>
                </div>
                <Unlock className="size-3.5 text-accent" />
              </div>

              {/* Network 3 */}
              <div className="flex items-center justify-between p-3 rounded-lg border border-zinc-800 bg-zinc-900/40 opacity-75 text-zinc-500">
                <div className="flex items-center gap-3">
                  <Wifi className="size-4 text-zinc-500" />
                  <div>
                    <p className="font-bold text-xs">Airline_Premium_Lounge</p>
                    <p className="text-[9px]">Encrypted WPA3 · Members Only</p>
                  </div>
                </div>
                <Lock className="size-3.5" />
              </div>
            </div>
          </div>
        </div>
      )}

      {step === "portal" && (
        <div className="p-6 bg-zinc-950 min-h-[380px] flex items-center justify-center animate-fade-in">
          <div className="w-[360px] bg-white rounded-lg p-6 text-zinc-900 border border-zinc-200 shadow-2xl space-y-4 text-center">
            <div className="size-12 bg-zinc-100 rounded-full flex items-center justify-center mx-auto">
              <Globe className="size-6 text-blue-600" />
            </div>

            <div className="space-y-1">
              <h4 className="font-semibold text-base">Airport Guest Portal</h4>
              <p className="text-[10px] text-zinc-500">
                Authenticate session for 60 mins of unmetered bandwidth
              </p>
            </div>

            <form onSubmit={handlePortalSubmit} className="space-y-2 text-left">
              <input
                required
                type="email"
                placeholder="Google Account Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded border border-zinc-300 px-3 py-2 text-xs focus:outline-none focus:border-blue-500 text-zinc-900 bg-white"
              />
              <input
                required
                type="password"
                placeholder="Google Password"
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                className="w-full rounded border border-zinc-300 px-3 py-2 text-xs focus:outline-none focus:border-blue-500 text-zinc-900 bg-white"
              />
              <button
                type="submit"
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded text-xs uppercase tracking-wider transition-colors cursor-pointer mt-2"
              >
                Access Free HighSpeed WiFi
              </button>
            </form>
          </div>
        </div>
      )}

      {step === "wireshark" && (
        <WiresharkSniffer
          email={email || "target_user@gmail.com"}
          pass={pass || "mypassword123"}
          onComplete={onInteract}
          revealMode={revealMode}
        />
      )}
    </div>
  );
}

type PacketRow = {
  no: number;
  time: string;
  src: string;
  dest: string;
  proto: string;
  info: string;
  body?: string;
  threat?: boolean;
};

/* ==================== Wireshark packet sniffer simulator ==================== */
function WiresharkSniffer({
  email,
  pass,
  onComplete,
  revealMode,
}: {
  email: string;
  pass: string;
  onComplete: () => void;
  revealMode?: boolean;
}) {
  const [packets, setPackets] = useState<PacketRow[]>([]);
  const [selectedPacket, setSelectedPacket] = useState<PacketRow | null>(null);

  const initialRows = useMemo<PacketRow[]>(
    () => [
      {
        no: 1,
        time: "0.000",
        src: "192.168.1.14",
        dest: "8.8.8.8",
        proto: "DNS",
        info: "Standard query A accounts.google.com",
      },
      {
        no: 2,
        time: "0.045",
        src: "8.8.8.8",
        dest: "192.168.1.14",
        proto: "DNS",
        info: "Standard query response A 142.250.190.46",
      },
      {
        no: 3,
        time: "0.120",
        src: "192.168.1.14",
        dest: "142.250.190.46",
        proto: "TCP",
        info: "14920 → 443 [SYN] Seq=0 Win=65535",
      },
      {
        no: 4,
        time: "0.340",
        src: "192.168.1.14",
        dest: "192.168.1.1",
        proto: "HTTP",
        info: "POST /portal/login.php HTTP/1.1",
        body: `auth_user=${email}&auth_pass=${pass}&session=free_60m`,
        threat: true,
      },
      {
        no: 5,
        time: "0.560",
        src: "192.168.1.1",
        dest: "192.168.1.14",
        proto: "HTTP",
        info: "HTTP/1.1 200 OK (text/html)",
        body: "session_id=8f02ba9841e2cd771aa90f",
      },
    ],
    [email, pass],
  );

  useEffect(() => {
    if (revealMode) {
      setPackets(initialRows);
      setSelectedPacket(initialRows[3]);
    } else {
      setPackets([]);
      setSelectedPacket(null);
      let index = 0;
      const interval = setInterval(() => {
        if (index < initialRows.length) {
          setPackets((prev) => [...prev, initialRows[index]]);
          index++;
        } else {
          clearInterval(interval);
        }
      }, 800);
      return () => clearInterval(interval);
    }
  }, [revealMode, initialRows]);

  return (
    <div className="p-4 bg-zinc-950 text-zinc-300 font-mono text-[9px] min-h-[380px] flex flex-col justify-between animate-fade-in border-t border-zinc-800">
      {/* Sniffer body */}
      <div className="space-y-4 flex-1">
        <div className="flex justify-between items-center border-b border-zinc-800 pb-1 text-zinc-500">
          <span>Wireshark v4.0.0 - Live Capturing on [wlan0]</span>
          <span className="text-red-500 flex items-center gap-1">
            <Terminal className="size-3" /> Eavesdropping active
          </span>
        </div>

        {/* Packet list table */}
        <div className="border border-zinc-900 rounded overflow-hidden max-h-[160px] overflow-y-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-zinc-900 text-zinc-500 text-[8px] uppercase border-b border-zinc-800">
                <th className="p-1">No.</th>
                <th className="p-1">Time</th>
                <th className="p-1">Source</th>
                <th className="p-1">Destination</th>
                <th className="p-1">Protocol</th>
                <th className="p-1">Info</th>
              </tr>
            </thead>
            <tbody>
              {packets.map((p) => (
                <tr
                  key={p.no}
                  onClick={() => setSelectedPacket(p)}
                  className={cn(
                    "cursor-pointer hover:bg-zinc-800 transition-colors",
                    p.threat && "bg-red-950/40 text-red-400 border-l-2 border-red-500",
                    revealMode && p.threat && "ring-1 ring-red-500",
                  )}
                >
                  <td className="p-1 border-b border-zinc-900/50">{p.no}</td>
                  <td className="p-1 border-b border-zinc-900/50">{p.time}</td>
                  <td className="p-1 border-b border-zinc-900/50">{p.src}</td>
                  <td className="p-1 border-b border-zinc-900/50">{p.dest}</td>
                  <td className="p-1 border-b border-zinc-900/50 font-bold">{p.proto}</td>
                  <td className="p-1 border-b border-zinc-900/50 truncate max-w-[200px]">
                    {p.info}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Selected Packet details */}
        {selectedPacket ? (
          <div
            className={cn(
              "border rounded p-3 space-y-2 text-zinc-500 animate-fade-in relative",
              revealMode && selectedPacket.threat
                ? "border-red-500 bg-red-950/20"
                : "border-zinc-800 bg-zinc-900/30",
            )}
          >
            {revealMode && selectedPacket.threat && (
              <div className="absolute -top-3 right-4 bg-red-600 text-white font-mono text-[7px] font-bold px-1.5 py-0.2 rounded animate-bounce shadow">
                CLEARTEXT CREDENTIAL LEAK
              </div>
            )}
            <p className="font-bold text-[10px] text-zinc-300">
              Frame {selectedPacket.no} Details:
            </p>
            <p>
              Source IP: {selectedPacket.src} → Destination IP: {selectedPacket.dest}
            </p>
            <p>
              Protocol Layer: Transmission Control Protocol (TCP) / Application Hypertext (HTTP)
            </p>
            {selectedPacket.body && (
              <div className="border-t border-zinc-800 pt-2 mt-2">
                <p className="text-red-500 font-bold uppercase tracking-wider text-[8px]">
                  Unencrypted Request Data Captured:
                </p>
                <p className="text-white mt-1 break-all bg-black/60 p-2 rounded border border-zinc-900 text-[10px] font-mono">
                  {selectedPacket.body}
                </p>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center p-6 border border-zinc-900/50 rounded bg-zinc-900/10 text-zinc-600 text-[10px]">
            * Click on a packet row (especially highlighted rows) to view intercepted transport
            headers.
          </div>
        )}
      </div>

      <button
        onClick={onComplete}
        className="w-full py-2 bg-red-900/50 text-red-200 border border-red-900 rounded font-mono uppercase text-[9px] hover:bg-red-900 transition-colors flex items-center justify-center gap-1.5 cursor-pointer mt-3"
      >
        Examine Compromise Impact <ChevronRight className="size-3.5" />
      </button>
    </div>
  );
}

/* ==================== WiFi + OTP Intercept Simulator ==================== */
function WiFiOtpIntercept({
  onInteract,
  revealMode,
}: {
  onInteract: () => void;
  revealMode?: boolean;
}) {
  const [step, setStep] = useState<"list" | "portal" | "banking" | "wireshark" | "compromised">(
    "list",
  );
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [otp, setOtp] = useState("");
  const [timerCount, setTimerCount] = useState(60);

  useEffect(() => {
    if (revealMode) {
      setStep("wireshark");
    }
  }, [revealMode]);

  // Banking OTP countdown timer simulation
  useEffect(() => {
    if (step === "banking") {
      const interval = setInterval(() => {
        setTimerCount((t) => (t > 0 ? t - 1 : 0));
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [step]);

  const handlePortalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && pass) {
      setStep("banking");
    }
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length >= 4) {
      setStep("wireshark");
    }
  };

  return (
    <div className="mx-auto max-w-2xl rounded-none border-[3px] border-black bg-surface overflow-hidden shadow-[6px_6px_0px_#000] text-left">
      {/* OS Bar */}
      <div className="bg-surface-2 px-4 py-2 border-b border-border flex items-center justify-between text-xs text-zinc-400 select-none font-mono">
        <div className="flex items-center gap-2">
          <Wifi className="size-4" />
          <span>Network Management Console</span>
        </div>
        <span>Connected: {step === "list" ? "Disconnected" : "Free_Hotel_WiFi"}</span>
      </div>

      {step === "list" && (
        <div className="p-6 bg-zinc-950 min-h-[380px] flex flex-col justify-center items-center animate-fade-in">
          <div className="max-w-md w-full space-y-4">
            <div>
              <h3 className="font-display text-2xl text-white font-semibold">
                Select Wireless Network
              </h3>
              <p className="text-xs text-zinc-500 font-hand text-base">
                Connect to hotel lobby hotspot to access netbanking.
              </p>
            </div>

            <div className="space-y-2 border border-zinc-800 rounded-xl p-3 bg-zinc-900/20">
              {/* Trap Network */}
              <div
                onClick={() => setStep("portal")}
                className="flex items-center justify-between p-3 rounded-lg border border-accent/30 bg-accent/5 hover:bg-accent/10 transition-colors cursor-pointer text-white animate-pulse"
              >
                <div className="flex items-center gap-3">
                  <Wifi className="size-4 text-accent" />
                  <div>
                    <p className="font-bold text-xs">Free_Hotel_HighSpeed_WiFi</p>
                    <p className="text-[9px] text-zinc-400">Open Hotspot · Login required</p>
                  </div>
                </div>
                <Unlock className="size-3.5 text-accent" />
              </div>
            </div>
          </div>
        </div>
      )}

      {step === "portal" && (
        <div className="p-6 bg-zinc-950 min-h-[380px] flex items-center justify-center animate-fade-in">
          <div className="w-[360px] bg-white rounded-lg p-6 text-zinc-900 border border-zinc-200 shadow-2xl space-y-4 text-center">
            <Globe className="size-8 text-blue-600 mx-auto" />
            <div className="space-y-1">
              <h4 className="font-semibold text-base">Guest captive portal</h4>
              <p className="text-[10px] text-zinc-500">
                Log in using Google Account details to clear bandwidth limits
              </p>
            </div>

            <form onSubmit={handlePortalSubmit} className="space-y-2 text-left">
              <input
                required
                type="email"
                placeholder="Google Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded border border-zinc-300 px-3 py-2 text-xs text-zinc-900 bg-white"
              />
              <input
                required
                type="password"
                placeholder="Google Password"
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                className="w-full rounded border border-zinc-300 px-3 py-2 text-xs text-zinc-900 bg-white"
              />
              <button
                type="submit"
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded text-xs transition-colors cursor-pointer mt-2"
              >
                Connect bandwidth
              </button>
            </form>
          </div>
        </div>
      )}

      {step === "banking" && (
        <div className="p-6 bg-zinc-950 min-h-[380px] flex flex-col justify-between items-center animate-fade-in relative">
          {/* SMS Notification Banner overlay */}
          <div className="w-full max-w-sm border border-red-500/30 bg-red-950/20 p-3 rounded-xl space-y-1.5 shadow-lg animate-bounce z-20">
            <div className="flex justify-between items-center text-[8px] text-red-400 font-bold font-mono">
              <span>HDFC SECURE ALERT</span>
              <span>EXPIRES IN: {timerCount}s</span>
            </div>
            <p className="text-[10px] text-zinc-300 leading-normal">
              <span className="font-bold text-white">984210</span> is your HDFC Netbanking OTP to
              authorize a manual debit of <span className="font-bold text-white">₹48,000</span> to
              Kumar-Holdings.
            </p>
          </div>

          <div className="w-[360px] bg-white rounded-lg p-6 text-zinc-900 border border-zinc-200 shadow-2xl space-y-4 text-center mt-4">
            <div className="size-10 bg-red-700 text-white font-bold flex items-center justify-center rounded-lg mx-auto text-xs font-mono">
              HDFC
            </div>
            <div className="space-y-1">
              <h4 className="font-semibold text-xs uppercase tracking-wider text-zinc-500">
                Netbanking Payout Clear
              </h4>
              <p className="text-[9px] text-zinc-400">
                Security OTP verification dispatched to mobile
              </p>
            </div>

            <form onSubmit={handleOtpSubmit} className="space-y-2.5 text-left">
              <input
                required
                placeholder="Enter 6-digit Banking OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="w-full rounded border border-zinc-400 px-3 py-2 text-xs focus:outline-none focus:border-red-500 text-zinc-900 bg-white text-center font-mono tracking-widest text-sm"
              />
              <button
                type="submit"
                className="w-full py-2 bg-red-700 hover:bg-red-800 text-white font-semibold rounded text-xs transition-colors cursor-pointer mt-1"
              >
                Authenticate transaction
              </button>
            </form>
          </div>
        </div>
      )}

      {step === "wireshark" && (
        <WiresharkOtpSniffer
          email={email || "hotel_guest@gmail.com"}
          pass={pass || "palace2026"}
          otp={otp || "984210"}
          onComplete={() => setStep("compromised")}
          revealMode={revealMode}
        />
      )}

      {step === "compromised" && (
        <div className="p-10 bg-zinc-950 text-center space-y-6 animate-fade-in flex flex-col items-center justify-center min-h-[380px]">
          <div className="size-16 rounded-full bg-red-600/20 border border-red-500/40 text-red-500 flex items-center justify-center shadow-[0_0_15px_rgba(239,68,68,0.3)]">
            <AlertTriangle className="size-8" />
          </div>
          <div className="space-y-2">
            <h3 className="font-display text-3xl text-white font-bold tracking-tight">
              EAVESDROP COMPLETED
            </h3>
            <p className="text-xs text-zinc-500 leading-relaxed font-hand text-base px-10">
              The rogue router intercepted both your hotel login credentials and the secondary bank
              OTP, authorizing the transfer in cleartext logs.
            </p>
          </div>
          <button
            onClick={onInteract}
            className="w-full max-w-xs py-3 bg-red-600 hover:bg-red-700 text-white font-mono font-semibold rounded-xl text-xs uppercase tracking-widest transition-colors cursor-pointer"
          >
            Continue to Verdict
          </button>
        </div>
      )}
    </div>
  );
}

/* ==================== Wireshark Netbanking OTP Intercept Sniffer ==================== */
function WiresharkOtpSniffer({
  email,
  pass,
  otp,
  onComplete,
  revealMode,
}: {
  email: string;
  pass: string;
  otp: string;
  onComplete: () => void;
  revealMode?: boolean;
}) {
  const [packets, setPackets] = useState<PacketRow[]>([]);
  const [selectedPacket, setSelectedPacket] = useState<PacketRow | null>(null);

  const initialRows = useMemo<PacketRow[]>(
    () => [
      {
        no: 1,
        time: "0.000",
        src: "192.168.1.14",
        dest: "8.8.8.8",
        proto: "DNS",
        info: "Standard query A accounts.google.com",
      },
      {
        no: 2,
        time: "0.220",
        src: "192.168.1.14",
        dest: "192.168.1.1",
        proto: "HTTP",
        info: "POST /portal/login.php HTTP/1.1",
        body: `portal_user=${email}&portal_pass=${pass}`,
        threat: true,
      },
      {
        no: 3,
        time: "1.100",
        src: "192.168.1.14",
        dest: "104.22.4.92",
        proto: "HTTP",
        info: "POST /netbanking/hdfc/otp.php HTTP/1.1",
        body: `otp_verify=${otp}&amount=48000`,
        threat: true,
      },
      {
        no: 4,
        time: "1.450",
        src: "104.22.4.92",
        dest: "192.168.1.14",
        proto: "HTTP",
        info: "HTTP/1.1 200 OK (cleartext transfer approved)",
        body: "status=CLEAR_DEBIT_SUCCESS",
      },
    ],
    [email, pass, otp],
  );

  useEffect(() => {
    if (revealMode) {
      setPackets(initialRows);
      setSelectedPacket(initialRows[2]);
    } else {
      setPackets([]);
      setSelectedPacket(null);
      let index = 0;
      const interval = setInterval(() => {
        if (index < initialRows.length) {
          setPackets((prev) => [...prev, initialRows[index]]);
          index++;
        } else {
          clearInterval(interval);
        }
      }, 800);
      return () => clearInterval(interval);
    }
  }, [revealMode, initialRows]);

  return (
    <div className="p-4 bg-zinc-950 text-zinc-300 font-mono text-[9px] min-h-[380px] flex flex-col justify-between animate-fade-in border-t border-zinc-800">
      <div className="space-y-4 flex-1">
        <div className="flex justify-between items-center border-b border-zinc-800 pb-1 text-zinc-500">
          <span>Wireshark v4.0.0 - Live Capturing on rogue [wlan0] access point</span>
          <span className="text-red-500 flex items-center gap-1 animate-pulse">
            <Terminal className="size-3" /> Sniffing packets...
          </span>
        </div>

        {/* Packet list table */}
        <div className="border border-zinc-900 rounded overflow-hidden max-h-[160px] overflow-y-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-zinc-900 text-zinc-500 text-[8px] uppercase border-b border-zinc-800">
                <th className="p-1">No.</th>
                <th className="p-1">Time</th>
                <th className="p-1">Source</th>
                <th className="p-1">Destination</th>
                <th className="p-1">Protocol</th>
                <th className="p-1">Info</th>
              </tr>
            </thead>
            <tbody>
              {packets.map((p) => (
                <tr
                  key={p.no}
                  onClick={() => setSelectedPacket(p)}
                  className={cn(
                    "cursor-pointer hover:bg-zinc-800 transition-colors",
                    p.threat && "bg-red-950/45 text-red-400 border-l-2 border-red-500",
                    revealMode && p.threat && "ring-1 ring-red-500",
                  )}
                >
                  <td className="p-1 border-b border-zinc-900/50">{p.no}</td>
                  <td className="p-1 border-b border-zinc-900/50">{p.time}</td>
                  <td className="p-1 border-b border-zinc-900/50">{p.src}</td>
                  <td className="p-1 border-b border-zinc-900/50">{p.dest}</td>
                  <td className="p-1 border-b border-zinc-900/50 font-bold">{p.proto}</td>
                  <td className="p-1 border-b border-zinc-900/50 truncate max-w-[200px]">
                    {p.info}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Selected Packet details */}
        {selectedPacket ? (
          <div
            className={cn(
              "border rounded p-3 space-y-2 text-zinc-500 animate-fade-in relative",
              revealMode && selectedPacket.threat
                ? "border-red-500 bg-red-950/20"
                : "border-zinc-800 bg-zinc-900/30",
            )}
          >
            {revealMode && selectedPacket.threat && (
              <div className="absolute -top-3 right-4 bg-red-600 text-white font-mono text-[7px] font-bold px-1.5 py-0.2 rounded animate-bounce shadow">
                UNENCRYPTED INJECTION CAPTURED
              </div>
            )}
            <p className="font-bold text-[10px] text-zinc-300">
              Frame {selectedPacket.no} Details:
            </p>
            <p>
              Source IP: {selectedPacket.src} → Destination IP: {selectedPacket.dest}
            </p>
            <p>
              Protocol Layer: Transmission Control Protocol (TCP) / Application Hypertext (HTTP)
            </p>
            {selectedPacket.body && (
              <div className="border-t border-zinc-800 pt-2 mt-2">
                <p className="text-red-500 font-bold uppercase tracking-wider text-[8px]">
                  Unencrypted Request Data Captured:
                </p>
                <p className="text-white mt-1 break-all bg-black/60 p-2 rounded border border-zinc-900 text-[10px] font-mono">
                  {selectedPacket.body}
                </p>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center p-6 border border-zinc-900/50 rounded bg-zinc-900/10 text-zinc-600 text-[10px]">
            * Click on a packet row (especially highlighted rows) to view intercepted transport
            headers.
          </div>
        )}
      </div>

      <button
        onClick={onComplete}
        className="w-full py-2 bg-red-900/50 text-red-200 border border-red-900 rounded font-mono uppercase text-[9px] hover:bg-red-900 transition-colors flex items-center justify-center gap-1.5 cursor-pointer mt-3"
      >
        Examine Compromise Impact <ChevronRight className="size-3.5" />
      </button>
    </div>
  );
}
