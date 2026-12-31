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
  const [eventBookingLog, setEventBookingLog] = useState<string>("Click slots below to toggle ACID locking constraints.");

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
      setJenkinsLogs(["[INFO] Initializing dynamic pipeline hook...", "[INFO] Fetching main branch update..."]);
      const t1 = setTimeout(() => {
        setJenkinsLogs(prev => [
          ...prev,
          "[INFO] Pulled code successfully from Remote.",
          "[MAVEN] Clean package: Running test framework suite...",
          "[MAVEN] Active Unit Tests: 14/14 tests passed successfully."
        ]);
      }, 1000);
      const t2 = setTimeout(() => {
        let platformLog = "";
        if (deploymentTarget === "Minikube") {
          platformLog = "[K8S] Dynamic rolling upgrade command dispatched to local Minikube cluster nodes.";
        } else if (deploymentTarget === "AWS EKS") {
          platformLog = "[AWS] Dispatching production Helm charts over target AWS EKS multi-AZ spot nodegroups.";
        } else {
          platformLog = "[GCP] Dispatching container manifest layout descriptor to Serverless Cloud Run service entrypoint.";
        }
        setJenkinsLogs(prev => [
          ...prev,
          "[DOCKER] Packing target payload into alpine-java-jre image layer",
          "[DOCKER] Syncing artifacts -> Docker Hub Registry [jestinshaji/spring-node]",
          platformLog
        ]);
      }, 2000);
      const t3 = setTimeout(() => {
        let successLog = "";
        if (deploymentTarget === "Minikube") {
          successLog = "[SUCCESS] Local cluster rolling update complete! 0-downtime transition secured under 1.2s.";
        } else if (deploymentTarget === "AWS EKS") {
          successLog = "[SUCCESS] High-availability multi-region EKS traffic balance verified! Scaled nodes stable under high load.";
        } else {
          successLog = "[SUCCESS] Cloud Run revision traffic routing 100% updated dynamically. Cold starts bypassed successfully!";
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
      `[AUTH] Barcode '${barcodeInput}' decrypted & securely authenticated.`,
      `[NODEALLOC] Target Grid: '${selectedLaboratory}' selected. Recounting current density factor...`,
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
      setEventBookingLog(`[TX_OK] May ${dateNum} secured. SERIALIZABLE lock acquired, database sequence updated.`);
    } else {
      setEventBookingLog(`[TX_RELEASE] May ${dateNum} released. Row lock de-allocated. Shared buffers reclaimed.`);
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
        <div className="w-full h-full flex flex-col font-mono text-[11px] text-muted p-6 bg-[#faf9fd] space-y-4 min-h-[280px]">
          <div className="flex items-center justify-between border-b border-line pb-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-500/80 animate-pulse" />
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-purple-500/80" />
              <span className="text-ink text-[11px] ml-2 font-black uppercase tracking-widest block">
                OpsPilot K8s Multitenancy Control
              </span>
            </div>
            <span className="text-[11px] text-emerald-800 font-bold bg-emerald-50 border border-[#22c55e]/20 px-2.5 py-1 rounded">
              CLUSTER ACTIVE
            </span>
          </div>

          {/* Top inputs */}
          <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr_1fr] items-center justify-between gap-3 bg-panel p-3 rounded-xl border border-line">
            <div className="flex items-center gap-2">
              <span className="text-[11px] text-muted font-bold uppercase tracking-widest shrink-0">Namespace:</span>
              <select
                aria-label="Namespace" value={selectedNamespace}
                onChange={(e) => {
                  setSelectedNamespace(e.target.value as any);
                  setTenantLog([`[INFO] Switched context to namespace: ${e.target.value}`]);
                }}
                disabled={isDeployingTenant}
                className="bg-page text-[11px] text-cyan-800 font-bold uppercase outline-none cursor-pointer border border-line rounded px-2 py-1 w-full"
              >
                <option value="student-app-1">student-proj-alpha</option>
                <option value="student-app-2">student-proj-beta</option>
                <option value="student-app-3">student-proj-gamma</option>
              </select>
            </div>

            <div className="flex items-center justify-center gap-3">
              <span className="text-[11px] text-muted font-bold uppercase tracking-widest">Replicas:</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setReplicaCount(prev => Math.max(1, prev - 1))}
                  disabled={isDeployingTenant || replicaCount <= 1}
                  className="bg-raised hover:bg-line border border-line text-ink w-5 h-5 rounded flex items-center justify-center text-xs font-bold disabled:opacity-30 cursor-pointer"
                >
                  -
                </button>
                <span className="text-xs font-bold text-ink w-4 text-center">{replicaCount}</span>
                <button
                  onClick={() => setReplicaCount(prev => Math.min(5, prev + 1))}
                  disabled={isDeployingTenant || replicaCount >= 5}
                  className="bg-raised hover:bg-line border border-line text-ink w-5 h-5 rounded flex items-center justify-center text-xs font-bold disabled:opacity-30 cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            <button
              onClick={() => setIsDeployingTenant(true)}
              disabled={isDeployingTenant}
              className="bg-accent hover:bg-violet-800 text-page px-3 py-1.5 rounded text-[11px] font-black tracking-widest cursor-pointer disabled:opacity-40 uppercase h-full flex items-center justify-center"
            >
              {isDeployingTenant ? "Deploying..." : "Deploy Tenant Pods"}
            </button>
          </div>

          {/* Middle panel with telemetry bars */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-panel border border-line p-3 rounded-xl flex flex-col justify-between">
              <span className="text-[11px] text-muted uppercase font-black">CPU QUOTA UTILIZATION</span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-sm font-bold text-ink">{(cpuUsage * (replicaCount / 2)).toFixed(1)}%</span>
                <span className="text-[11px] text-muted">of 2.0 vCPU max</span>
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
              <span className="text-[11px] text-muted uppercase font-black">MEM QUOTA UTILIZATION</span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-sm font-bold text-ink">{(memUsage * (replicaCount / 2.5)).toFixed(1)}%</span>
                <span className="text-[11px] text-muted">of 4.0 GiB max</span>
              </div>
              <div className="w-full bg-raised h-1.5 rounded-full overflow-hidden mt-2">
                <motion.div
                  className="bg-gradient-to-r from-purple-400 to-purple-500 h-full"
                  animate={{ width: `${Math.min(100, memUsage * (replicaCount / 2.5))}%` }}
                  transition={{ type: "spring", stiffness: 60 }}
                />
              </div>
            </div>
          </div>

          {/* Lower terminal */}
          <div className="flex-1 bg-panel rounded-xl border border-line p-4 overflow-y-auto space-y-1.5 text-[11px] max-h-[110px] scrollbar-none">
            {tenantLog.length === 0 ? (
              <div className="h-full flex flex-col justify-center items-center text-center text-muted font-sans py-4">
                <Terminal className="w-5 h-5 opacity-20 mb-1" />
                <span>Select a tenant namespace & replica count, then click Deploy Tenant Pods.</span>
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
        <div className="w-full h-full flex flex-col font-mono text-xs text-muted p-6 bg-[#faf9fd] space-y-4 min-h-[280px]">
          <div className="flex items-center justify-between border-b border-line pb-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-neutral-800" />
              <span className="w-2.5 h-2.5 rounded-full bg-neutral-700" />
              <span className="w-2.5 h-2.5 rounded-full bg-neutral-600" />
              <span className="text-muted text-[11px] ml-2 font-black uppercase tracking-widest block">
                Jenkins Kubernetes Orchestrator Sandbox
              </span>
            </div>
            <span className="text-[11px] text-muted font-bold bg-raised px-2.5 py-1 rounded border border-line">
              V2.414 LTS
            </span>
          </div>

          {/* Control actions */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleRunPipeline}
              disabled={jenkinsStatus === "building"}
              className="bg-accent hover:bg-violet-800 text-page px-4 py-2 rounded-lg text-[11px] font-black tracking-widest transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50 shadow-md"
            >
              <Play className="w-3 h-3" />
              {jenkinsStatus === "building" ? "EXECUTING HOOK..." : "TRIGGER PIPELINE RELEASE"}
            </button>

            <div className="flex items-center gap-1 bg-page px-2 py-1 border border-line rounded-lg">
              <span className="text-[11px] text-muted font-bold uppercase tracking-widest">Platform:</span>
              <select
                aria-label="Platform" value={deploymentTarget}
                onChange={(e) => setDeploymentTarget(e.target.value as any)}
                disabled={jenkinsStatus === "building"}
                className="bg-transparent text-[11px] text-cyan-800 font-bold uppercase outline-none cursor-pointer border-none p-0.5"
              >
                <option value="Minikube" className="bg-page text-ink">Minikube (Local)</option>
                <option value="AWS EKS" className="bg-page text-ink">AWS EKS (Secure Cloud)</option>
                <option value="Cloud Run" className="bg-page text-ink">GCP Cloud Run</option>
              </select>
            </div>
          </div>

          {/* Internal Terminal Output */}
          <div className="flex-1 bg-panel rounded-xl border border-line p-4 overflow-y-auto space-y-2 text-[11px] scrollbar-none">
            {jenkinsStatus === "idle" && (
              <div className="h-full flex flex-col justify-center items-center text-center text-muted font-sans">
                <Terminal className="w-7 h-7 opacity-20 mb-2" />
                <span>Click "TRIGGER PIPELINE RELEASE" to simulate docker layer triggers and rolling deployments.</span>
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
        <div className="w-full h-full flex flex-col font-mono text-xs text-muted p-6 bg-[#faf9fd] space-y-4 min-h-[280px]">
          <div className="flex items-center justify-between border-b border-line pb-3">
            <span className="text-[11px] text-muted font-black uppercase tracking-widest">
              Device Checkin & Attendance Registry System
            </span>
            <span className="text-[11px] text-muted font-bold">
              Node Server Ready
            </span>
          </div>

          {/* Barcode Scanner Inputs */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <label className="text-[11px] text-muted uppercase font-black tracking-widest">
                  RFID BADGE NO:
                </label>
                <input
                  type="text"
                  aria-label="RFID badge number" value={barcodeInput}
                  onChange={(e) => setBarcodeInput(e.target.value)}
                  className="bg-panel border border-line px-3 py-1.5 rounded-lg text-xs text-ink max-w-[140px] font-mono focus:border-cyan-500/30 outline-none"
                />
              </div>

              <button
                onClick={handleBarcodeScan}
                className="px-4 py-2 bg-gradient-to-r from-purple-500/10 to-indigo-500/10 hover:from-purple-500/20 hover:to-indigo-500/20 text-purple-800 border border-purple-500/20 hover:border-purple-500/40 rounded-lg text-[11px] font-bold tracking-widest cursor-pointer uppercase transition-all"
              >
                Scan Student ID
              </button>

              <div className="flex items-center gap-1 bg-page px-2 py-1 border border-line rounded-lg">
                <span className="text-[11px] text-muted font-bold uppercase tracking-widest">Lab:</span>
                <select
                  aria-label="Laboratory" value={selectedLaboratory}
                  onChange={(e) => setSelectedLaboratory(e.target.value as any)}
                  className="bg-transparent text-[11px] text-cyan-800 font-bold uppercase outline-none cursor-pointer border-none p-0.5"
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
                <span className="text-[11px] text-muted block uppercase font-bold tracking-widest">ALLOCATED STATION</span>
                <span className="text-xl font-black text-ink mt-2">
                  {lastAllocatedSeat ? lastAllocatedSeat : "WAITING DISPATCH"}
                </span>
                <div className="w-2 h-2 rounded-full mt-3 bg-neutral-600 animate-pulse" />
              </div>

              <div className="sm:col-span-7 bg-panel border border-line rounded-xl p-3 text-[11px] h-20 overflow-y-auto space-y-1">
                {allocationLog.length === 0 ? (
                  <span className="text-muted block text-center pt-4 font-sans italic">
                    Submit or edit an ID scan above to trigger allocation database pipelines.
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
        <div className="w-full h-full flex flex-col font-mono text-xs text-muted p-6 bg-[#faf9fd] space-y-4 min-h-[280px]">
          <div className="flex items-center justify-between border-b border-line pb-3">
            <span className="text-[11px] text-muted font-bold uppercase tracking-widest font-black">
              PostgreSQL Transaction Schedules Node
            </span>
            <span className="text-cyan-800 text-[11px] font-bold bg-page px-2.5 py-1 rounded border border-line">
              ACID Transaction Map (Click to Toggle)
            </span>
          </div>

          {/* Calendar visual booking slots */}
          <div className="grid grid-cols-4 gap-2 text-center text-[11px] flex-1">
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
                  <span className="text-[11px] font-mono block opacity-60">MAY {dateNum}</span>
                  <div className="text-xs font-black leading-none py-1.5 font-sans tracking-wide">
                    {isReserved ? "RESERVED" : "VACANT"}
                  </div>
                  <span className="text-[7.5px] opacity-40 block tracking-wider uppercase font-black">
                    {isReserved ? "ROW LOCK" : "RESERVE"}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Interactive transaction audit log display */}
          <div className="p-2 px-3 rounded-lg bg-page border border-line text-[11px] text-muted leading-relaxed font-mono flex items-center gap-1.5 min-h-[28px]">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping inline-block shrink-0" />
            <span>{eventBookingLog}</span>
          </div>
        </div>
      )}

      {/* Simulation Module 4: Music Mood AI */}
      {proj.id === "music-recommender" && (
        <div className="w-full h-full flex flex-col font-mono text-xs text-muted p-6 bg-[#faf9fd] space-y-4 min-h-[280px]">
          <div className="flex items-center justify-between border-b border-line pb-3">
            <span className="text-[11px] text-muted font-bold uppercase tracking-widest block font-black">
              Facial Contour Sentiment Recsys Module
            </span>
            <span className="text-ink text-[11px] font-bold bg-raised px-2 py-0.5 rounded border border-line">
              92.4% Neural Precision
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
            {/* Face wireframe loop */}
            <div className="relative rounded-xl bg-panel border border-line p-4 flex flex-col justify-between overflow-hidden">
              <span className="absolute top-2 left-2 text-[11px] font-bold text-muted uppercase">FRONT_CAM NODE</span>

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
                    className={`text-[11px] py-1 px-2 rounded-full border transition-all cursor-pointer ${
                      selectedMusicMood === md
                        ? "bg-accent text-page border-accent font-bold"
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
                <span className="text-[11px] text-muted uppercase font-black block mb-2">NEURAL MATCHED QUEUE:</span>
                {emotionScanning ? (
                  <div className="py-6 text-center text-[11px] text-muted animate-pulse">Querying recommender vector map...</div>
                ) : (
                  <div className="space-y-1.5">
                    {simulatedTracks.map((tr, tidx) => (
                      <div key={tidx} className="flex items-center gap-2 text-[11px] text-ink">
                        <Play className="w-2.5 h-2.5 text-muted" />
                        <span className="truncate">{tr}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <span className="text-[11px] text-muted font-bold uppercase tracking-wider">
                Synchronized with Spotify API Feed
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
