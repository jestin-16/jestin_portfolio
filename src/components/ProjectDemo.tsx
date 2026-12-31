import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { Play, Terminal } from "lucide-react";
import { Project } from "../types";

export default function ProjectDemo({ proj }: { proj: Project }) {
  // Simulation pipeline states
  const [deploymentTarget, setDeploymentTarget] = useState<"Minikube" | "AWS EKS" | "Cloud Run">("Minikube");
  const [selectedLaboratory, setSelectedLaboratory] = useState<"MCA Lab 3" | "B.Tech DSP" | "Mainframe Core">("MCA Lab 3");
  const [eventSlots, setEventSlots] = useState<boolean[]>([
    true, false, false, true, false, true, false, false
  ]);
  const [eventBookingLog, setEventBookingLog] = useState<string>("Select a date to reserve it or cancel a booking.");

  const [jenkinsLogs, setJenkinsLogs] = useState<string[]>([]);
  const [jenkinsStatus, setJenkinsStatus] = useState<"idle" | "building" | "success">("idle");
  const [barcodeInput, setBarcodeInput] = useState("JS-MCA-2026-902");
  const [lastAllocatedSeat, setLastAllocatedSeat] = useState<string | null>(null);
  const [allocationLog, setAllocationLog] = useState<string[]>([]);
  const [selectedMusicMood, setSelectedMusicMood] = useState<string>("Melancholic - Calm");
  const [emotionScanning, setEmotionScanning] = useState(false);
  const [simulatedTracks, setSimulatedTracks] = useState<string[]>([
    "Chopin - Nocturne Op. 9 No. 2",
    "Erik Satie - Gymnopédie No.1",
    "Debussy - Clair de Lune"
  ]);

  // OpsPilot Simulation states
  const [selectedNamespace, setSelectedNamespace] = useState<"student-app-1" | "student-app-2" | "student-app-3">("student-app-1");
  const [replicaCount, setReplicaCount] = useState<number>(2);
  const [isDeployingTenant, setIsDeployingTenant] = useState<boolean>(false);
  const [tenantLog, setTenantLog] = useState<string[]>([]);
  const [cpuUsage, setCpuUsage] = useState<number>(30); // baseline
  const [memUsage, setMemUsage] = useState<number>(40); // baseline

  useEffect(() => {
    if (isDeployingTenant) {
      setTenantLog([
        `[K8S] Dynamic request received for namespace: ${selectedNamespace}`,
        `[RBAC] Authenticated deployment request from tenant identity.`,
        `[QUOTA] Enforcing namespace limits: max CPU 2.0 / max MEM 4.0Gi`,
      ]);
      const t1 = setTimeout(() => {
        setTenantLog(prev => [
          ...prev,
          `[SCHEDULER] Spawning ${replicaCount} replicas of Java Spring Boot microservice...`,
          `[POD] Pod opspilot-app-replica-1 -> ContainerCreating`,
          replicaCount > 1 ? `[POD] Pod opspilot-app-replica-2 -> ContainerCreating` : "",
          replicaCount > 2 ? `[POD] Pod opspilot-app-replica-3 -> ContainerCreating` : "",
          replicaCount > 3 ? `[POD] Pod opspilot-app-replica-4 -> ContainerCreating` : "",
          replicaCount > 4 ? `[POD] Pod opspilot-app-replica-5 -> ContainerCreating` : "",
        ].filter(Boolean));
        setCpuUsage(15);
        setMemUsage(25);
      }, 700);

      const t2 = setTimeout(() => {
        setTenantLog(prev => [
          ...prev,
          `[POD] All target pods are running cleanly. Liveness/Readiness probes passed.`,
          `[INGRESS] Generating dynamic virtual path mapping: http://${selectedNamespace}.opspilot.local`,
          `[PROMETHEUS] Target telemetry initialized. Scraping CPU/Memory metrics live...`,
        ]);
        setCpuUsage(35 + Math.floor(Math.random() * 8));
        setMemUsage(45 + Math.floor(Math.random() * 8));
        setIsDeployingTenant(false);
      }, 1800);

      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }
  }, [isDeployingTenant, selectedNamespace, replicaCount]);

  // Run simulated processes on component mounting
  useEffect(() => {
    if (jenkinsStatus === "building") {
      setJenkinsLogs(["[INFO] Received a GitHub webhook.", "[INFO] Fetching main branch update..."]);
      const t1 = setTimeout(() => {
        setJenkinsLogs(prev => [
          ...prev,
          "[INFO] Checked out the latest commit.",
          "[MAVEN] Running unit tests…",
          "[MAVEN] All 14 tests passed."
        ]);
      }, 1000);
      const t2 = setTimeout(() => {
        let platformLog = "";
        if (deploymentTarget === "Minikube") {
          platformLog = "[K8S] Dynamic rolling upgrade command dispatched to local Minikube cluster nodes.";
        } else if (deploymentTarget === "AWS EKS") {
          platformLog = "[AWS] Applying the Helm chart to Amazon EKS.";
        } else {
          platformLog = "[GCP] Creating a new Cloud Run revision.";
        }
        setJenkinsLogs(prev => [
          ...prev,
          "[DOCKER] Building the application image.",
          "[DOCKER] Syncing artifacts -> Docker Hub Registry [jestinshaji/spring-node]",
          platformLog
        ]);
      }, 2000);
      const t3 = setTimeout(() => {
        let successLog = "";
        if (deploymentTarget === "Minikube") {
          successLog = "[SUCCESS] Minikube rollout complete. All replicas are ready.";
        } else if (deploymentTarget === "AWS EKS") {
          successLog = "[SUCCESS] EKS rollout complete. All replicas are ready.";
        } else {
          successLog = "[SUCCESS] Cloud Run is sending all traffic to the new revision.";
        }
        setJenkinsLogs(prev => [
          ...prev,
          successLog
        ]);
        setJenkinsStatus("success");
      }, 3200);

      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
      };
    }
  }, [jenkinsStatus, deploymentTarget]);

  const handleRunPipeline = () => {
    setJenkinsStatus("building");
  };

  const handleBarcodeScan = () => {
    if (!barcodeInput) return;
    let labMachines: string[] = [];
    if (selectedLaboratory === "MCA Lab 3") {
      labMachines = ["MCA-Station-9B", "MCA-Station-12A", "MCA-Station-3C", "MCA-Station-7F"];
    } else if (selectedLaboratory === "B.Tech DSP") {
      labMachines = ["DSP-Rig-101", "DSP-Rig-204", "DSP-Rig-402", "DSP-Rig-305"];
    } else {
      labMachines = ["CORE-Cabinet-01A", "CORE-Cabinet-03F", "CORE-Cabinet-02B"];
    }
    const randomMachine = labMachines[Math.floor(Math.random() * labMachines.length)];
    setLastAllocatedSeat(randomMachine);
    setAllocationLog([
      `[AUTH] Barcode '${barcodeInput}' accepted.`,
      `[NODEALLOC] Target Grid: '${selectedLaboratory}' selected. Checking availability…`,
      `[RESERVED] Session active. Device assigned -> Station: ${randomMachine}.`
    ]);
  };

  const handleToggleEventSlot = (index: number) => {
    const nextSlots = [...eventSlots];
    const isNowReserved = !nextSlots[index];
    nextSlots[index] = isNowReserved;
    setEventSlots(nextSlots);

    const dateNum = 24 + index;
    if (isNowReserved) {
      setEventBookingLog(`[TX_OK] May ${dateNum} reserved. Booking saved.`);
    } else {
      setEventBookingLog(`[TX_RELEASE] May ${dateNum} is available again. Booking canceled.`);
    }
  };

  const handleMoodSelect = (mood: string) => {
    setEmotionScanning(true);
    setSelectedMusicMood(mood);
    const tracksMap: Record<string, string[]> = {
      "Melancholic - Calm": [
        "Chopin - Nocturne Op. 9 No. 2",
        "Erik Satie - Gymnopédie No.1",
        "Debussy - Clair de Lune"
      ],
      "Energetic - Focused": [
        "Hans Zimmer - Time (Inception Remix)",
        "Ludwig Göransson - CAN YOU HEAR THE MUSIC",
        "Daft Punk - Tron Legacy Standard"
      ],
      "Anxious - Relaxing Ambient": [
        "Marconi Union - Weightless",
        "Brian Eno - An Ending (Ascent)",
        "Aphex Twin - Rhubarb Acoustic"
      ]
    };

    setTimeout(() => {
      setSimulatedTracks(tracksMap[mood] || []);
      setEmotionScanning(false);
    }, 800);
  };

  return (
    <div className="simulation">
      {/* Simulation Module 0: OpsPilot Multi-tenant Orchestrator */}
      {proj.id === "opspilot" && (
        <div className="w-full h-full flex flex-col font-sans text-sm text-muted p-6 bg-page space-y-4 min-h-[280px]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-500/80 animate-pulse" />
              <span className="w-2.5 h-2.5 rounded-full bg-sky-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-accent/80" />
              <span className="text-ink text-sm ml-2 font-semibold block">
                Pod deployment
              </span>
            </div>
            <span className="text-sm text-emerald-800 font-bold bg-emerald-50 border border-[#22c55e]/20 px-2.5 py-1 rounded">
              Cluster active
            </span>
          </div>

          {/* Top inputs */}
          <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr_1fr] items-center justify-between gap-3 bg-panel p-3 rounded-xl border border-line">
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted font-bold shrink-0">Namespace</span>
              <select
                aria-label="Namespace" value={selectedNamespace}
                onChange={(e) => {
                  setSelectedNamespace(e.target.value as any);
                  setTenantLog([`[INFO] Switched context to namespace: ${e.target.value}`]);
                }}
                disabled={isDeployingTenant}
                className="bg-page text-sm text-cyan-800 font-bold cursor-pointer border border-line rounded px-2 py-1 w-full"
              >
                <option value="student-app-1">student-app-1</option>
                <option value="student-app-2">student-app-2</option>
                <option value="student-app-3">student-app-3</option>
              </select>
            </div>

            <div className="flex items-center justify-center gap-3">
              <span className="text-sm text-muted font-bold">Replicas</span>
              <div className="flex items-center gap-2">
                <button
                  aria-label="Decrease replicas" onClick={() => setReplicaCount(prev => Math.max(1, prev - 1))}
                  disabled={isDeployingTenant || replicaCount <= 1}
                  className="bg-raised hover:bg-line border border-line text-ink w-5 h-5 rounded flex items-center justify-center text-sm font-bold disabled:opacity-30 cursor-pointer"
                >
                  -
                </button>
                <span className="text-sm font-bold text-ink w-4 text-center">{replicaCount}</span>
                <button
                  aria-label="Increase replicas" onClick={() => setReplicaCount(prev => Math.min(5, prev + 1))}
                  disabled={isDeployingTenant || replicaCount >= 5}
                  className="bg-raised hover:bg-line border border-line text-ink w-5 h-5 rounded flex items-center justify-center text-sm font-bold disabled:opacity-30 cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            <button
              onClick={() => setIsDeployingTenant(true)}
              disabled={isDeployingTenant}
              className="bg-accent hover:bg-accent-hover text-panel px-3 py-1.5 rounded text-sm font-semibold cursor-pointer disabled:opacity-40 h-full flex items-center justify-center"
            >
              {isDeployingTenant ? "Deploying..." : "Deploy pods"}
            </button>
          </div>

          {/* Middle panel with telemetry bars */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-panel border border-line p-3 rounded-xl flex flex-col justify-between">
              <span className="text-sm text-muted font-semibold">CPU usage</span>
              <div className="flex flex-wrap items-baseline gap-x-2 mt-1">
                <span className="text-sm font-bold text-ink whitespace-nowrap">{(cpuUsage * (replicaCount / 2)).toFixed(1)}%</span>
                <span className="text-sm text-muted">of 2 vCPU</span>
              </div>
              <div className="w-full bg-raised h-1.5 rounded-full overflow-hidden mt-2">
                <motion.div
                  className="bg-gradient-to-r from-cyan-400 to-cyan-500 h-full"
                  animate={{ width: `${Math.min(100, cpuUsage * (replicaCount / 2))}%` }}
                  transition={{ type: "spring", stiffness: 60 }}
                />
              </div>
            </div>

            <div className="bg-panel border border-line p-3 rounded-xl flex flex-col justify-between">
              <span className="text-sm text-muted font-semibold">Memory usage</span>
              <div className="flex flex-wrap items-baseline gap-x-2 mt-1">
                <span className="text-sm font-bold text-ink whitespace-nowrap">{(memUsage * (replicaCount / 2.5)).toFixed(1)}%</span>
                <span className="text-sm text-muted">of 4 GiB</span>
              </div>
              <div className="w-full bg-raised h-1.5 rounded-full overflow-hidden mt-2">
                <motion.div
                  className="bg-gradient-to-r from-blue-400 to-accent h-full"
                  animate={{ width: `${Math.min(100, memUsage * (replicaCount / 2.5))}%` }}
                  transition={{ type: "spring", stiffness: 60 }}
                />
              </div>
            </div>
          </div>

          {/* Lower terminal */}
          <div className="flex-1 bg-panel rounded-xl border border-line p-4 overflow-y-auto space-y-1.5 text-sm max-h-[180px] font-mono">
            {tenantLog.length === 0 ? (
              <div className="h-full flex flex-col justify-center items-center text-center text-muted font-sans py-4">
                <Terminal className="w-5 h-5 opacity-20 mb-1" />
                <span>Choose a namespace and replica count, then deploy the pods to see the log.</span>
              </div>
            ) : (
              tenantLog.map((log, lidx) => (
                <div
                  key={lidx}
                  className={`leading-relaxed font-mono ${
                    log.includes("[K8S]") || log.includes("[QUOTA]")
                      ? "text-cyan-800"
                      : log.includes("[POD]")
                      ? "text-yellow-800"
                      : log.includes("[INGRESS]") || log.includes("[PROMETHEUS]")
                      ? "text-green-800 font-semibold"
                      : "text-muted"
                  }`}
                >
                  {log}
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Simulation Module 1: CI/CD Pipeline */}
      {proj.id === "microservices-cicd" && (
        <div className="w-full h-full flex flex-col font-sans text-sm text-muted p-6 bg-page space-y-4 min-h-[280px]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-neutral-800" />
              <span className="w-2.5 h-2.5 rounded-full bg-neutral-700" />
              <span className="w-2.5 h-2.5 rounded-full bg-neutral-600" />
              <span className="text-muted text-sm ml-2 font-semibold block">
                Jenkins pipeline
              </span>
            </div>
            <span className="text-sm text-muted font-bold bg-raised px-2.5 py-1 rounded border border-line">
              Simulation
            </span>
          </div>

          {/* Control actions */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleRunPipeline}
              disabled={jenkinsStatus === "building"}
              className="bg-accent hover:bg-accent-hover text-panel px-4 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50 shadow-md"
            >
              <Play className="w-3 h-3" />
              {jenkinsStatus === "building" ? "Building…" : "Run pipeline"}
            </button>

            <div className="flex items-center gap-1 bg-page px-2 py-1 border border-line rounded-lg">
              <span className="text-sm text-muted font-bold">Platform</span>
              <select
                aria-label="Platform" value={deploymentTarget}
                onChange={(e) => setDeploymentTarget(e.target.value as any)}
                disabled={jenkinsStatus === "building"}
                className="bg-transparent text-sm text-cyan-800 font-bold cursor-pointer border-none p-0.5"
              >
                <option value="Minikube" className="bg-page text-ink">Minikube (Local)</option>
                <option value="AWS EKS" className="bg-page text-ink">AWS EKS</option>
                <option value="Cloud Run" className="bg-page text-ink">GCP Cloud Run</option>
              </select>
            </div>
          </div>

          {/* Internal Terminal Output */}
          <div className="flex-1 bg-panel rounded-xl border border-line p-4 overflow-y-auto space-y-2 text-sm scrollbar-none">
            {jenkinsStatus === "idle" && (
              <div className="h-full flex flex-col justify-center items-center text-center text-muted font-sans">
                <Terminal className="w-7 h-7 opacity-20 mb-2" />
                <span>Choose a platform and run the pipeline to see each build and deployment step.</span>
              </div>
            )}

            {jenkinsLogs.map((log, lidx) => (
              <div
                key={lidx}
                className={`leading-relaxed font-mono ${
                  log.includes("[SUCCESS]")
                    ? "text-ink font-bold"
                    : log.includes("[DOCKER]")
                    ? "text-ink font-bold"
                    : log.includes("[INFO]")
                    ? "text-muted"
                    : "text-muted"
                }`}
              >
                {log}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Simulation Module 2: Lab Automation Seating */}
      {proj.id === "lab-automation" && (
        <div className="w-full h-full flex flex-col font-sans text-sm text-muted p-6 bg-page space-y-4 min-h-[280px]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
            <span className="text-sm text-muted font-semibold">
              Lab check-in
            </span>
            <span className="text-sm text-muted font-bold">
              Ready
            </span>
          </div>

          {/* Barcode Scanner Inputs */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <label htmlFor="student-id" className="text-sm text-muted font-semibold">
                  Student ID
                </label>
                <input
                  type="text"
                  id="student-id" value={barcodeInput}
                  onChange={(e) => setBarcodeInput(e.target.value)}
                  className="bg-panel border border-line px-3 py-1.5 rounded-lg text-sm text-ink max-w-[154px] font-mono focus:border-accent"
                />
              </div>

              <button
                onClick={handleBarcodeScan}
                className="px-4 py-2 bg-raised hover:bg-blue-100 text-accent border border-accent/20 hover:border-accent/40 rounded-lg text-sm font-bold cursor-pointer transition-all"
              >
                Scan ID
              </button>

              <div className="flex items-center gap-1 bg-page px-2 py-1 border border-line rounded-lg">
                <span className="text-sm text-muted font-bold">Lab</span>
                <select
                  aria-label="Laboratory" value={selectedLaboratory}
                  onChange={(e) => setSelectedLaboratory(e.target.value as any)}
                  className="bg-transparent text-sm text-cyan-800 font-bold cursor-pointer border-none p-0.5"
                >
                  <option value="MCA Lab 3" className="bg-page text-ink">MCA Computing Lab 3</option>
                  <option value="B.Tech DSP" className="bg-page text-ink">Aeronautics DSP Lab 1</option>
                  <option value="Mainframe Core" className="bg-page text-ink">Central Core Mainframe</option>
                </select>
              </div>
            </div>

            {/* Seating Assignment Visual Matrix */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-2">
              <div className="sm:col-span-5 bg-panel border border-line rounded-xl p-4 flex flex-col justify-center items-center text-center">
                <span className="text-sm text-muted block font-bold">Assigned computer</span>
                <span className="text-xl font-semibold text-ink mt-2">
                  {lastAllocatedSeat ? lastAllocatedSeat : "Waiting for scan"}
                </span>
                <div className="w-2 h-2 rounded-full mt-3 bg-neutral-600 animate-pulse" />
              </div>

              <div className="sm:col-span-7 bg-panel border border-line rounded-xl p-3 text-sm h-20 overflow-y-auto space-y-1">
                {allocationLog.length === 0 ? (
                  <span className="text-muted block text-center pt-4 font-sans italic">
                    Choose a lab and scan the sample ID to assign a computer.
                  </span>
                ) : (
                  allocationLog.map((log, iidx) => (
                    <div key={iidx} className="text-muted leading-relaxed">
                      {log}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Simulation Module 3: Event Booking */}
      {proj.id === "event-management" && (
        <div className="w-full h-full flex flex-col font-sans text-sm text-muted p-6 bg-page space-y-4 min-h-[280px]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
            <span className="text-sm text-muted font-semibold">
              Event calendar
            </span>
            <span className="text-cyan-800 text-sm font-bold bg-page px-2.5 py-1 rounded border border-line">
              May 24–31
            </span>
          </div>

          {/* Calendar visual booking slots */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-sm flex-1">
            {eventSlots.map((isReserved, i) => {
              const dateNum = 24 + i;

              return (
                <button
                  key={i}
                  onClick={() => handleToggleEventSlot(i)}
                  className={`rounded-xl border p-3 flex flex-col justify-between transition-all duration-300 transform active:scale-95 text-left cursor-pointer ${
                    isReserved
                      ? "bg-red-50 border-red-500/20 text-red-800 hover:bg-red-100 hover:border-red-500/30 shadow-[inset_0_1px_10px_rgba(239,68,68,0.05)]"
                      : "bg-emerald-50 border-emerald-500/10 text-emerald-800 hover:bg-emerald-100 hover:border-emerald-500/30"
                  }`}
                >
                  <span className="text-sm font-mono block">May {dateNum}</span>
                  <div className="text-sm font-semibold leading-none py-1.5 font-sans tracking-wide">
                    {isReserved ? "Reserved" : "Available"}
                  </div>
                  <span className="text-sm underline underline-offset-2">
                    {isReserved ? "Cancel" : "Reserve"}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Interactive transaction audit log display */}
          <div className="p-2 px-3 rounded-lg bg-page border border-line text-sm text-muted leading-relaxed font-mono flex items-center gap-1.5 min-h-[28px]">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping inline-block shrink-0" />
            <span>{eventBookingLog}</span>
          </div>
        </div>
      )}

      {/* Simulation Module 4: Music Mood AI */}
      {proj.id === "music-recommender" && (
        <div className="w-full h-full flex flex-col font-sans text-sm text-muted p-6 bg-page space-y-4 min-h-[280px]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
            <span className="text-sm text-muted font-semibold block">
              Choose a mood
            </span>
            <span className="text-ink text-sm font-bold bg-raised px-2 py-0.5 rounded border border-line">
              Simulation
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
            {/* Face wireframe loop */}
            <div className="relative rounded-xl bg-panel border border-line p-4 flex flex-col justify-between overflow-hidden">
              <span className="absolute top-2 left-2 text-sm font-bold text-muted">Sample face</span>

              {/* Scanning head shape */}
              <div className="flex-1 flex justify-center items-center relative py-6">
                <div className="w-16 h-16 rounded-full border border-dashed border-line relative flex justify-center items-center">
                  <div className="absolute top-5 left-3 w-1.5 h-1.5 rounded-full bg-neutral-500" />
                  <div className="absolute top-5 right-3 w-1.5 h-1.5 rounded-full bg-neutral-500" />
                  <div className="w-8 h-4 border-b-2 border-line rounded-b-full mt-3 animate-pulse" />
                </div>
                {/* Scan Beam */}
                <div className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-neutral-500 to-transparent animate-bounce top-2" />
              </div>

              <div className="flex gap-1 justify-center">
                {["Melancholic - Calm", "Energetic - Focused", "Anxious - Relaxing Ambient"].map((md) => (
                  <button
                    key={md}
                    onClick={() => handleMoodSelect(md)}
                    className={`text-sm py-1 px-2 rounded-full border transition-all cursor-pointer ${
                      selectedMusicMood === md
                        ? "bg-accent text-panel border-accent font-bold"
                        : "bg-panel border-line text-muted hover:text-ink"
                    }`}
                  >
                    {md.split(" - ")[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* Music rec queue results */}
            <div className="bg-panel border border-line p-4 rounded-xl flex flex-col justify-between">
              <div>
                <span className="text-sm text-muted font-semibold block mb-2">Suggested tracks</span>
                {emotionScanning ? (
                  <div className="py-6 text-center text-sm text-muted animate-pulse">Finding tracks…</div>
                ) : (
                  <div className="space-y-1.5">
                    {simulatedTracks.map((tr, tidx) => (
                      <div key={tidx} className="flex items-center gap-2 text-sm text-ink">
                        <Play className="w-2.5 h-2.5 text-muted" />
                        <span className="truncate">{tr}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <span className="text-sm text-muted font-bold">
                Sample playlist
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
