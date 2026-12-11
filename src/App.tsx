import React, { useState, useRef, useEffect } from "react";
import { 
  Sparkles, 
  Play, 
  Pause, 
  Download, 
  Languages, 
  RotateCcw, 
  Trash2, 
  Clock, 
  HeartHandshake, 
  Sliders, 
  Volume2, 
  VolumeX, 
  FileText, 
  Check, 
  Copy, 
  ChevronRight, 
  Info, 
  Radio, 
  Activity, 
  FileEdit, 
  AlertCircle,
  HelpCircle,
  Volume1,
  RefreshCw
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Predefined UNICEF campaign scenarios
const CAMPAIGNS = [
  {
    id: "nutrition",
    name: "Acute Child Malnutrition",
    objective: "Urgent fundraising to distribute ready-to-use therapeutic food (RUTF) to children suffering from extreme malnutrition.",
    defaultScript: "Every ten seconds, a child dies in the world from acute malnutrition. These are entire lives cut short before they even begin. At UNICEF, we work tirelessly in the most vulnerable communities, delivering ready-to-use therapeutic food. But time is running out for thousands of them. Your donation today is the difference between life and death. Please, don't look away. Go to unicef.org and save a life now.",
  },
  {
    id: "health",
    name: "Children and maternal health",
    objective: "Funds to secure crucial prenatal care, neonatal packages, vaccines, and healthcare resources for moms and newborns in remote regions.",
    defaultScript: "Every child deserves a healthy start in life, and every mother deserves a safe birth. In remote and marginalized regions, simple infections and lack of healthcare turn childbirth into an extreme danger. UNICEF delivers essential prenatal vitamins, sterile birthing kits, and life-saving newborn vaccines. Your support today keeps mothers and babies alive. Help us protect new life. Visit unicef.org now.",
  },
  {
    id: "wash",
    name: "Water, sanitation and hygiene (WASH)",
    objective: "Funding to deliver safe drinking water, establish handwashing stations, construct latrines, and distribute hygiene packages in vulnerable communities.",
    defaultScript: "Dirty water is a silent killer, claiming the lives of thousands of children every single day. UNICEF's WASH teams are on the ground installing clean water pumps, building sanitary latrines, and distributing critical hygiene kits. Safe water and clean spaces are not a privilege—they are a basic human right. Help us protect vulnerable families from preventable diseases. Donate at unicef.org today.",
  },
  {
    id: "girls",
    name: "Girls' rights and girl's empowerment",
    objective: "Support campaigns to keep girls in school, end child marriage, protect girls from violence, and provide equal leadership opportunities.",
    defaultScript: "When you empower a girl, you change the world. Yet millions of girls are still denied an education, forced into early marriage, or kept in the shadows. UNICEF works globally to keep girls in classrooms, protect them from violence, and champion their leadership. A girl's voice is powerful, and her future is limitless. Stand with them today. Go to unicef.org and empower a girl.",
  },
  {
    id: "emergencies",
    name: "Support to Children in Onset Emergencies",
    objective: "Provide immediate assistance including shelter, water, and first-aid kits within hours of natural disasters or sudden-onset crises.",
    defaultScript: "When disaster strikes, children suffer first and worst. Within hours of an earthquake, hurricane, or sudden catastrophe, UNICEF is on the ground delivering emergency shelter, clean water, and lifesaving medical supplies. Every second counts when a child's world is turned upside down. Your urgent contribution allows us to act instantly and save lives. Please, donate now at unicef.org.",
  },
  {
    id: "conflict",
    name: "Support to Children in Conflict Zones",
    objective: "Protecting children in active war zones by building safe learning spaces, offering psycho-social support, and securing vital nutrition.",
    defaultScript: "Children do not start wars, yet they pay the highest price. In conflict zones around the globe, families are trapped under constant threat, losing their homes, their schools, and their peace. UNICEF remains on the frontlines to provide safe zones, psycho-social healing, and life-saving nutrition to children caught in crossfire. Bring them hope amidst the chaos. Stand with them today at unicef.org.",
  },
  {
    id: "refugees",
    name: "Support to Children in the move (Refugees)",
    objective: "Providing continuous protection, registration support, warm clothing, and healthcare to migrant and refugee children.",
    defaultScript: "They are children first, no matter where they are or where they came from. Fleeing violence and extreme poverty, millions of children are on the move as refugees and migrants. Alone or with their families, they face immense dangers on their journey. UNICEF provides warm clothes, safe shelters, health checks, and protection at every step. Let's welcome them with hope. Support refugee children at unicef.org.",
  },
  {
    id: "custom",
    name: "Custom Campaign (Your Own Objective)",
    objective: "",
    defaultScript: "Type your own draft here or click 'Generate Script with AI' to draft a high-impact voiceover script from your campaign objective.",
  }
];

// Spanish, English, and Portuguese regional accents configuration
const ACCENTS = [
  { id: "American English", name: "American English", flag: "🇺🇸", language: "English", desc: "Standard American English pronunciation and vocabulary." },
  { id: "British English", name: "British English", flag: "🇬🇧", language: "English", desc: "British English pronunciation (RP) and spelling conventions." },
  { id: "Indian English", name: "Indian English", flag: "🇮🇳", language: "English", desc: "Standard Indian English pronunciation, rhythm, and phrasing." },
  { id: "Portuguese (Brazil)", name: "Portuguese (Brazil)", flag: "🇧🇷", language: "Portuguese", desc: "Warm, expressive Brazilian Portuguese cadence, vocabulary, and pronunciation." },
  { id: "Portuguese (Portugal)", name: "Portuguese (Portugal)", flag: "🇵🇹", language: "Portuguese", desc: "Authentic European Portuguese pronunciation, phrasing, and intonation." },
  { id: "Colombian Spanish", name: "Colombian Spanish", flag: "🇨🇴", language: "Spanish", desc: "Warm, clear, and polite Colombian Spanish tone and phrasing." },
  { id: "Chilean Spanish", name: "Chilean Spanish", flag: "🇨🇱", language: "Spanish", desc: "Fast-paced Chilean Spanish cadence and vocabulary." },
  { id: "Mexican Spanish", name: "Mexican Spanish", flag: "🇲🇽", language: "Spanish", desc: "Clear Mexican pronunciation and local phrasing." },
  { id: "Rioplatense Spanish", name: "Rioplatense Spanish", flag: "🇦🇷", language: "Spanish", desc: "Argentine/Uruguayan 'vos' usage and melodic intonation." },
  { id: "Peruvian Spanish", name: "Peruvian Spanish", flag: "🇵🇪", language: "Spanish", desc: "Classic neutral-leaning Peruvian pronunciation." },
  { id: "Ecuadorian Spanish", name: "Ecuadorian Spanish", flag: "🇪🇨", language: "Spanish", desc: "Ecuadorian Spanish phrasing and Sierra/Coastal pronunciation." }
];

// Available prebuilt voices from Gemini TTS (30 voices)
const VOICES = [
  // Female voices
  { id: "Kore", name: "Kore (Female · Firm)", gender: "Female", desc: "Clear, warm, firm, and empathetic female voice. Perfect for human-centric storytelling." },
  { id: "Aoede", name: "Aoede (Female · Breezy)", gender: "Female", desc: "Bright, eloquent, and expressive female voice. Great for inspiring messages." },
  { id: "Zephyr", name: "Zephyr (Female · Bright)", gender: "Female", desc: "Crisp, bright, and engaging female voice. Ideal for uplifting campaigns." },
  { id: "Leda", name: "Leda (Female · Youthful)", gender: "Female", desc: "Fresh, youthful, and approachable female voice. Great for youth and education appeals." },
  { id: "Callirrhoe", name: "Callirrhoe (Female · Easy-going)", gender: "Female", desc: "Relaxed, natural, and reassuring female voice. Suited for warm narrative storytelling." },
  { id: "Autonoe", name: "Autonoe (Female · Bright)", gender: "Female", desc: "Radiant, articulate, and clear female voice. Great for hopeful humanitarian stories." },
  { id: "Despina", name: "Despina (Female · Smooth)", gender: "Female", desc: "Smooth, polished, and flowing female voice. Ideal for documentary-style narration." },
  { id: "Erinome", name: "Erinome (Female · Clear)", gender: "Female", desc: "Crystal-clear, direct, and poised female voice. Great for journalistic clarity." },
  { id: "Laomedeia", name: "Laomedeia (Female · Upbeat)", gender: "Female", desc: "Lively, positive, and energetic female voice. Ideal for empowering messages." },
  { id: "Achernar", name: "Achernar (Female · Soft)", gender: "Female", desc: "Soft, gentle, and tender female voice. Moving for intimate humanitarian stories." },
  { id: "Gacrux", name: "Gacrux (Female · Mature)", gender: "Female", desc: "Mature, grounded, and authoritative female voice. Ideal for institutional appeals." },
  { id: "Vindemiatrix", name: "Vindemiatrix (Female · Gentle)", gender: "Female", desc: "Calm, compassionate, and gentle female voice. Deeply empathetic for sensitive stories." },
  { id: "Sulafat", name: "Sulafat (Female · Warm)", gender: "Female", desc: "Rich, warm, and heartfelt female voice. Perfect for emotional donor connections." },
  // Male voices
  { id: "Puck", name: "Puck (Male · Upbeat)", gender: "Male", desc: "Youthful, energetic, and direct male voice. Great for capturing attention on social media." },
  { id: "Charon", name: "Charon (Male · Informative)", gender: "Male", desc: "Deep, solemn, and informative news-style male voice. Ideal for journalistic reports." },
  { id: "Fenrir", name: "Fenrir (Male · Excitable)", gender: "Male", desc: "Intense, powerful, and dramatic male voice. Perfect for urgent crisis appeals." },
  { id: "Orus", name: "Orus (Male · Firm)", gender: "Male", desc: "Firm, decisive, and resonant male voice. Strong for authoritative calls to action." },
  { id: "Enceladus", name: "Enceladus (Male · Breathy)", gender: "Male", desc: "Soft, breathy, and intimate male voice. Evocative for quiet, emotional storytelling." },
  { id: "Iapetus", name: "Iapetus (Male · Clear)", gender: "Male", desc: "Clear, steady, and articulate male voice. Reliable for informative humanitarian briefings." },
  { id: "Umbriel", name: "Umbriel (Male · Easy-going)", gender: "Male", desc: "Easy-going, warm, and conversational male voice. Approachable for community campaigns." },
  { id: "Algieba", name: "Algieba (Male · Smooth)", gender: "Male", desc: "Smooth, velvety, and composed male voice. Polished for broadcast narration." },
  { id: "Algenib", name: "Algenib (Male · Gravelly)", gender: "Male", desc: "Textured, gravelly, and raw male voice. Powerful for dramatic frontline stories." },
  { id: "Rasalgethi", name: "Rasalgethi (Male · Informative)", gender: "Male", desc: "Measured, thoughtful, and informative male voice. Great for field correspondent scripts." },
  { id: "Alnilam", name: "Alnilam (Male · Firm)", gender: "Male", desc: "Confident, firm, and steady male voice. Effective for institutional and emergency broadcasts." },
  { id: "Schedar", name: "Schedar (Male · Even)", gender: "Male", desc: "Even, balanced, and composed male voice. Versatile for documentary and educational narration." },
  { id: "Pulcherrima", name: "Pulcherrima (Male · Forward)", gender: "Male", desc: "Direct, forward, and assertive male voice. Compelling for urgent donor appeals." },
  { id: "Achird", name: "Achird (Male · Friendly)", gender: "Male", desc: "Friendly, open, and heartfelt male voice. Great for warm community engagement." },
  { id: "Zubenelgenubi", name: "Zubenelgenubi (Male · Casual)", gender: "Male", desc: "Casual, natural, and relatable male voice. Authentic for everyday conversational spots." },
  { id: "Sadachbia", name: "Sadachbia (Male · Lively)", gender: "Male", desc: "Lively, animated, and spirited male voice. Great for energetic awareness campaigns." },
  { id: "Sadaltager", name: "Sadaltager (Male · Knowledgeable)", gender: "Male", desc: "Knowledgeable, articulate, and trustworthy male voice. Ideal for expert briefings." },
];

interface HistoryItem {
  id: string;
  date: string;
  script: string;
  voiceName: string;
  accent: string;
  registerStyle?: string;
  objectiveName: string;
  tone: string;
  speed: string;
  intensity: string;
  audioBase64: string;
  analysis?: {
    wordCount: number;
    estimatedDurationSeconds: number;
    emphasisWords: string[];
    emotionsHeatmap: string;
    breathingMarkers: string;
  };
}

export default function App() {
  // Campaign State
  const [selectedCampaignId, setSelectedCampaignId] = useState<string>("nutrition");
  const [customObjective, setCustomObjective] = useState<string>("");
  const [duration, setDuration] = useState<string>("30s");
  const [accent, setAccent] = useState<string>("American English");
  const [registerStyle, setRegisterStyle] = useState<string>("refined");
  const [scriptText, setScriptText] = useState<string>(CAMPAIGNS[0].defaultScript);

  // Voice Style State
  const [selectedVoice, setSelectedVoice] = useState<string>("Kore");
  const [tonePreset, setTonePreset] = useState<string>("journalistic");
  const [speedPreset, setSpeedPreset] = useState<string>("normal");
  const [intensitySlider, setIntensitySlider] = useState<string>("standard");

  // App statuses
  const [isGeneratingScript, setIsGeneratingScript] = useState<boolean>(false);
  const [isAdaptingScript, setIsAdaptingScript] = useState<boolean>(false);
  const [isGeneratingVoice, setIsGeneratingVoice] = useState<boolean>(false);
  const [isAnalyzingScript, setIsAnalyzingScript] = useState<boolean>(false);
  const [isEditingGuide, setIsEditingGuide] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  // Active generated audio details
  const [audioUrl, setAudioUrl] = useState<string>("");
  const [audioDuration, setAudioDuration] = useState<number>(0);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [volume, setVolume] = useState<number>(0.8);
  const [isMuted, setIsMuted] = useState<boolean>(false);

  // Voice preview state
  const [isLoadingPreview, setIsLoadingPreview] = useState<boolean>(false);
  const [isPlayingPreview, setIsPlayingPreview] = useState<boolean>(false);

  // Script AI analysis details
  const [scriptAnalysis, setScriptAnalysis] = useState<{
    wordCount: number;
    estimatedDurationSeconds: number;
    emphasisWords: string[];
    emotionsHeatmap: string;
    breathingMarkers: string;
  } | null>({
    wordCount: 81,
    estimatedDurationSeconds: 32,
    emphasisWords: ["ten seconds", "dies", "therapeutic food", "difference", "save a life"],
    emotionsHeatmap: "Painful opening shock -> Connection through UNICEF's work -> High urgency final CTA",
    breathingMarkers: "Deep breath after 'begin' (around second 10). Solemn 1.5s pause before 'Your donation today'."
  });

  const [emphasisInputValue, setEmphasisInputValue] = useState<string>("ten seconds, dies, therapeutic food, difference, save a life");

  // History State
  const [history, setHistory] = useState<HistoryItem[]>([]);

  // DOM Refs
  const audioPlayerRef = useRef<HTMLAudioElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const previewAudioRef = useRef<HTMLAudioElement | null>(null);
  const previewCacheRef = useRef<Map<string, string>>(new Map());
  const previewRequestIdRef = useRef<number>(0);

  // Load history on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("unicef_voiceovers_history");
      if (stored) {
        setHistory(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Error reading history from localStorage:", e);
    }
  }, []);

  // Save history helper
  const saveToHistory = (newItem: HistoryItem) => {
    const updated = [newItem, ...history];
    setHistory(updated);
    try {
      localStorage.setItem("unicef_voiceovers_history", JSON.stringify(updated));
    } catch (e) {
      console.error("Error saving history to localStorage:", e);
    }
  };

  // Delete from history
  const deleteFromHistory = (idToDelete: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = history.filter(item => item.id !== idToDelete);
    setHistory(updated);
    try {
      localStorage.setItem("unicef_voiceovers_history", JSON.stringify(updated));
    } catch (err) {
      console.error(err);
    }
  };

  // Update default script when campaign changes
  const handleCampaignChange = (campaignId: string) => {
    setSelectedCampaignId(campaignId);
    const campaign = CAMPAIGNS.find(c => c.id === campaignId);
    if (campaign) {
      setScriptText(campaign.defaultScript);
      setScriptAnalysis(null);
      setEmphasisInputValue("");
      setIsEditingGuide(false);
      if (campaignId !== "custom") {
        setCustomObjective("");
      }
    }
  };

  // Fetch AI generated script
  const generateScriptWithAI = async () => {
    setIsGeneratingScript(true);
    setErrorMessage(null);

    const activeObjective = selectedCampaignId === "custom" 
      ? customObjective 
      : CAMPAIGNS.find(c => c.id === selectedCampaignId)?.objective;

    if (selectedCampaignId === "custom" && !customObjective.trim()) {
      setErrorMessage("Please describe the objective of the custom campaign to generate the script.");
      setIsGeneratingScript(false);
      return;
    }

    try {
      const response = await fetch("/api/generate-script", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          objective: activeObjective,
          tone: tonePreset,
          duration,
          accent,
          register: registerStyle
        })
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Failed to communicate with the server.");
      }

      const data = await response.json();
      if (data.script) {
        setScriptText(data.script);
        if (data.analysis) {
          setScriptAnalysis(data.analysis);
          setEmphasisInputValue(data.analysis.emphasisWords?.join(", ") || "");
          setIsEditingGuide(false);
        }
      }
    } catch (err: any) {
      setErrorMessage(`Error generating the script: ${err.message}`);
    } finally {
      setIsGeneratingScript(false);
    }
  };

  // Accent Adaptation
  const adaptAccentOfScript = async () => {
    if (!scriptText.trim()) {
      setErrorMessage("Please write or generate a script first before adapting it.");
      return;
    }
    setIsAdaptingScript(true);
    setErrorMessage(null);

    try {
      const response = await fetch("/api/adapt-script", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          originalScript: scriptText,
          accent,
          register: registerStyle
        })
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Failed to adapt the script.");
      }

      const data = await response.json();
      if (data.adaptedScript) {
        setScriptText(data.adaptedScript);
        // update simple counts in analysis
        if (scriptAnalysis) {
          setScriptAnalysis({
            ...scriptAnalysis,
            wordCount: data.adaptedScript.split(/\s+/).length
          });
        }
      }
    } catch (err: any) {
      setErrorMessage(`Error adapting accent: ${err.message}`);
    } finally {
      setIsAdaptingScript(false);
    }
  };

  // Generate Voiceover Guide (Analyze script) without rewriting text
  const generateVoiceoverGuide = async () => {
    if (!scriptText.trim()) {
      setErrorMessage("Please write or paste a script first to generate its Voiceover Guide.");
      return;
    }
    setIsAnalyzingScript(true);
    setErrorMessage(null);

    try {
      const response = await fetch("/api/analyze-script", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          script: scriptText,
          accent,
          register: registerStyle,
          tone: tonePreset
        })
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Failed to analyze the script.");
      }

      const data = await response.json();
      if (data) {
        setScriptAnalysis({
          wordCount: data.wordCount || scriptText.split(/\s+/).filter(Boolean).length,
          estimatedDurationSeconds: data.estimatedDurationSeconds || Math.round(scriptText.split(/\s+/).filter(Boolean).length * 0.4),
          emphasisWords: data.emphasisWords || [],
          emotionsHeatmap: data.emotionsHeatmap || "Empathetic voiceover delivery.",
          breathingMarkers: data.breathingMarkers || "Pause naturally at periods."
        });
        setEmphasisInputValue(data.emphasisWords?.join(", ") || "");
        setIsEditingGuide(false);
      }
    } catch (err: any) {
      setErrorMessage(`Error generating Voiceover Guide: ${err.message}`);
    } finally {
      setIsAnalyzingScript(false);
    }
  };

  // Update fields of the script analysis guide directly
  const updateAnalysisField = (field: string, value: any) => {
    if (!scriptAnalysis) return;
    setScriptAnalysis({
      ...scriptAnalysis,
      [field]: value
    });
  };

  // Convert raw 16-bit PCM little-endian data to playable WAV blob URL
  const pcmToWavBlobUrl = (base64Pcm: string, sampleRate = 24000): string => {
    const binaryString = window.atob(base64Pcm);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }

    const buffer = new ArrayBuffer(44 + len);
    const view = new DataView(buffer);

    // RIFF identifier
    view.setUint32(0, 0x52494646, false); // "RIFF"
    view.setUint32(4, 36 + len, true);    // file size - 8
    view.setUint32(8, 0x57415645, false); // "WAVE"

    // Format chunk
    view.setUint32(12, 0x666d7420, false); // "fmt "
    view.setUint32(16, 16, true);          // chunk size
    view.setUint16(20, 1, true);           // mono PCM
    view.setUint16(22, 1, true);           // mono channel
    view.setUint32(24, sampleRate, true);  // sample rate
    view.setUint32(28, sampleRate * 2, true); // byte rate (sampleRate * channels * bytesPerSample)
    view.setUint16(32, 2, true);           // block align (channels * bytesPerSample)
    view.setUint16(34, 16, true);          // bits per sample

    // Data chunk
    view.setUint32(36, 0x64617461, false); // "data"
    view.setUint32(40, len, true);         // data length

    // Copy PCM samples
    const pcmDataDest = new Uint8Array(buffer, 44, len);
    pcmDataDest.set(bytes);

    const blob = new Blob([buffer], { type: "audio/wav" });
    return URL.createObjectURL(blob);
  };

  // Synthesize voiceover
  const generateVoiceover = async () => {
    if (!scriptText.trim()) {
      setErrorMessage("There is no text script to synthesize into a voiceover.");
      return;
    }
    setIsGeneratingVoice(true);
    setErrorMessage(null);
    setIsPlaying(false);

    try {
      const response = await fetch("/api/generate-voiceover", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          script: scriptText,
          voiceName: selectedVoice,
          tone: tonePreset,
          speed: speedPreset,
          intensity: intensitySlider,
          accent,
          register: registerStyle
        })
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Failed to synthesize audio.");
      }

      const data = await response.json();
      if (data.audioBase64) {
        const sampleRate = data.sampleRate || 24000;
        const wavUrl = pcmToWavBlobUrl(data.audioBase64, sampleRate);
        
        setAudioUrl(wavUrl);

        // Build a history item
        const campaignName = selectedCampaignId === "custom" 
          ? `Custom: ${customObjective.substring(0, 30)}...`
          : CAMPAIGNS.find(c => c.id === selectedCampaignId)?.name || "Voiceover";

        const newItem: HistoryItem = {
          id: Date.now().toString(),
          date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + " - " + new Date().toLocaleDateString([], { month: 'short', day: 'numeric' }),
          script: scriptText,
          voiceName: selectedVoice,
          accent,
          registerStyle,
          objectiveName: campaignName,
          tone: tonePreset,
          speed: speedPreset,
          intensity: intensitySlider,
          audioBase64: data.audioBase64,
          analysis: scriptAnalysis || {
            wordCount: scriptText.split(/\s+/).length,
            estimatedDurationSeconds: Math.ceil(scriptText.split(/\s+/).length / 2.5),
            emphasisWords: ["UNICEF", "urgency"],
            emotionsHeatmap: "Journalistic and emotional",
            breathingMarkers: "Natural pauses"
          }
        };

        saveToHistory(newItem);
      }
    } catch (err: any) {
      setErrorMessage(`Error synthesizing voiceover: ${err.message}. Please note that Gemini TTS API requires an active service key.`);
    } finally {
      setIsGeneratingVoice(false);
    }
  };

  // Load an item from history
  const loadHistoryItem = (item: HistoryItem) => {
    setScriptText(item.script);
    setSelectedVoice(item.voiceName);
    setAccent(item.accent);
    if (item.registerStyle) {
      setRegisterStyle(item.registerStyle);
    }
    setTonePreset(item.tone);
    setSpeedPreset(item.speed);
    setIntensitySlider(item.intensity);
    
    if (item.analysis) {
      setScriptAnalysis(item.analysis);
      setEmphasisInputValue(item.analysis.emphasisWords?.join(", ") || "");
    } else {
      setScriptAnalysis(null);
      setEmphasisInputValue("");
    }
    setIsEditingGuide(false);

    const wavUrl = pcmToWavBlobUrl(item.audioBase64, 24000);
    setAudioUrl(wavUrl);
    setIsPlaying(false);
  };

  // Stop active voice preview
  const stopPreview = () => {
    previewRequestIdRef.current += 1;
    if (previewAudioRef.current) {
      previewAudioRef.current.pause();
      previewAudioRef.current.currentTime = 0;
      previewAudioRef.current.onended = null;
      previewAudioRef.current.onerror = null;
      previewAudioRef.current = null;
    }
    setIsLoadingPreview(false);
    setIsPlayingPreview(false);
  };

  // Stop preview when voice or accent changes
  useEffect(() => {
    stopPreview();
  }, [selectedVoice, accent]);

  // Clean up cached preview object URLs on unmount
  useEffect(() => {
    const cache = previewCacheRef.current;
    return () => {
      if (previewAudioRef.current) {
        previewAudioRef.current.pause();
      }
      cache.forEach((url) => URL.revokeObjectURL(url));
      cache.clear();
    };
  }, []);

  // Pre-hear the currently selected voice in the selected accent
  const handlePreviewVoice = async () => {
    if (isPlayingPreview || isLoadingPreview) {
      stopPreview();
      return;
    }

    // Pause main audio player if playing so previews never overlap
    if (audioPlayerRef.current && !audioPlayerRef.current.paused) {
      audioPlayerRef.current.pause();
      setIsPlaying(false);
    }

    const requestId = ++previewRequestIdRef.current;
    const cacheKey = `${selectedVoice}::${accent}`;
    setErrorMessage(null);

    const playPreviewUrl = (url: string) => {
      if (previewRequestIdRef.current !== requestId) return;
      const previewAudio = new Audio(url);
      previewAudio.volume = isMuted ? 0 : volume;
      previewAudioRef.current = previewAudio;

      previewAudio.onended = () => {
        if (previewRequestIdRef.current === requestId) {
          setIsPlayingPreview(false);
          previewAudioRef.current = null;
        }
      };

      previewAudio.onerror = () => {
        if (previewRequestIdRef.current === requestId) {
          setIsPlayingPreview(false);
          previewAudioRef.current = null;
        }
      };

      setIsPlayingPreview(true);
      previewAudio.play().catch((err) => {
        console.error("Error playing voice preview:", err);
        if (previewRequestIdRef.current === requestId) {
          setIsPlayingPreview(false);
          previewAudioRef.current = null;
        }
      });
    };

    const cachedUrl = previewCacheRef.current.get(cacheKey);
    if (cachedUrl) {
      playPreviewUrl(cachedUrl);
      return;
    }

    setIsLoadingPreview(true);
    try {
      const response = await fetch("/api/preview-voice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          voiceName: selectedVoice,
          accent,
        }),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Failed to generate voice preview.");
      }

      const data = await response.json();
      if (previewRequestIdRef.current !== requestId) return;

      if (data.audioBase64) {
        const sampleRate = data.sampleRate || 24000;
        const wavUrl = pcmToWavBlobUrl(data.audioBase64, sampleRate);
        previewCacheRef.current.set(cacheKey, wavUrl);
        setIsLoadingPreview(false);
        playPreviewUrl(wavUrl);
      } else {
        throw new Error("No preview audio returned.");
      }
    } catch (err: any) {
      if (previewRequestIdRef.current === requestId) {
        setIsLoadingPreview(false);
        setErrorMessage(`Error previewing voice: ${err.message}`);
      }
    }
  };

  // Handle Playback Controls
  const togglePlay = () => {
    if (!audioUrl) return;
    const player = audioPlayerRef.current;
    if (!player) return;

    if (isPlaying) {
      player.pause();
      setIsPlaying(false);
    } else {
      stopPreview();
      player.play().catch(e => console.error("Error playing audio:", e));
      setIsPlaying(true);
    }
  };

  const stopAudio = () => {
    const player = audioPlayerRef.current;
    if (!player) return;
    player.pause();
    player.currentTime = 0;
    setIsPlaying(false);
    setCurrentTime(0);
  };

  useEffect(() => {
    const player = audioPlayerRef.current;
    if (!player) return;

    const onTimeUpdate = () => {
      setCurrentTime(player.currentTime);
    };

    const onLoadedMetadata = () => {
      setAudioDuration(player.duration);
    };

    const onEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };

    player.addEventListener("timeupdate", onTimeUpdate);
    player.addEventListener("loadedmetadata", onLoadedMetadata);
    player.addEventListener("ended", onEnded);

    // Sync state
    player.playbackRate = playbackSpeed;
    player.volume = volume;
    player.muted = isMuted;

    return () => {
      player.removeEventListener("timeupdate", onTimeUpdate);
      player.removeEventListener("loadedmetadata", onLoadedMetadata);
      player.removeEventListener("ended", onEnded);
    };
  }, [audioUrl, playbackSpeed, volume, isMuted]);

  // Adjust volume
  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (val === 0) {
      setIsMuted(true);
    } else {
      setIsMuted(false);
    }
  };

  // Seek Progress
  const handleProgressBarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const player = audioPlayerRef.current;
    if (!player) return;
    const seekTime = parseFloat(e.target.value);
    player.currentTime = seekTime;
    setCurrentTime(seekTime);
  };

  // Copy text helper
  const copyScriptToClipboard = () => {
    navigator.clipboard.writeText(scriptText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Formatter for time display
  const formatTime = (seconds: number) => {
    if (isNaN(seconds)) return "00:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // Procedural Glowing Digital Equalizer Animation on Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let phase = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const width = canvas.width;
      const height = canvas.height;

      // Draw subtle retro grid
      ctx.strokeStyle = "rgba(0, 145, 255, 0.05)";
      ctx.lineWidth = 1;
      for (let i = 20; i < width; i += 30) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, height);
        ctx.stroke();
      }
      for (let j = 10; j < height; j += 20) {
        ctx.beginPath();
        ctx.moveTo(0, j);
        ctx.lineTo(width, j);
        ctx.stroke();
      }

      // Draw horizontal axis
      ctx.strokeStyle = "rgba(0, 145, 255, 0.12)";
      ctx.beginPath();
      ctx.moveTo(0, height / 2);
      ctx.lineTo(width, height / 2);
      ctx.stroke();

      // Visual parameters
      const barCount = 70;
      const barWidth = 3;
      const gap = 3;
      const startX = (width - (barCount * (barWidth + gap))) / 2;

      // Draw frequency bars
      for (let i = 0; i < barCount; i++) {
        const x = startX + i * (barWidth + gap);
        const centerFactor = 1 - Math.abs(i - barCount / 2) / (barCount / 2);

        let barHeight = 4; // minimum height idle

        if (isPlaying) {
          // Genera ondas complejas combinando senos y ruido
          const w1 = Math.sin(i * 0.12 + phase);
          const w2 = Math.cos(i * 0.28 - phase * 1.4);
          const randomSpike = Math.random() * 0.4 + 0.6;
          
          barHeight = Math.max(
            4, 
            (w1 * 0.4 + w2 * 0.6) * (height * 0.75) * centerFactor * randomSpike + 4
          );
        } else if (audioUrl) {
          // Loaded audio preview shape (static waveform)
          const previewHeight = Math.sin(i * 0.18) * Math.cos(i * 0.05) * (height * 0.45) * centerFactor;
          barHeight = Math.max(4, Math.abs(previewHeight) + 4);
        }

        // Color gradient depending on height
        const alpha = Math.min(1, barHeight / (height * 0.7) + 0.3);
        const gradient = ctx.createLinearGradient(x, height / 2 - barHeight / 2, x, height / 2 + barHeight / 2);
        
        if (isPlaying) {
          gradient.addColorStop(0, `rgba(0, 145, 255, ${alpha})`); // Blue #0091FF
          gradient.addColorStop(0.5, `rgba(59, 130, 246, ${alpha})`); // Indigo/Blue
          gradient.addColorStop(1, `rgba(0, 145, 255, ${alpha})`);
        } else {
          gradient.addColorStop(0, `rgba(148, 163, 184, ${alpha})`); // Slate-400
          gradient.addColorStop(0.5, `rgba(100, 116, 139, ${alpha})`); // Slate-500
          gradient.addColorStop(1, `rgba(148, 163, 184, ${alpha})`);
        }

        ctx.fillStyle = gradient;
        
        // Draw centered bar
        ctx.fillRect(x, height / 2 - barHeight / 2, barWidth, barHeight);

        // Add small glowing peak dot if playing
        if (isPlaying && barHeight > 15 && i % 3 === 0) {
          ctx.fillStyle = "#0091FF";
          ctx.fillRect(x, height / 2 - barHeight / 2 - 4, barWidth, 2);
          ctx.fillRect(x, height / 2 + barHeight / 2 + 2, barWidth, 2);
        }
      }

      if (isPlaying) {
        // Speed of the animation tied to the playback speed
        phase += 0.12 * playbackSpeed;
      }

      animationId = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(animationId);
    };
  }, [isPlaying, audioUrl, playbackSpeed]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans selection:bg-[#0091FF]/20 selection:text-slate-900">
      
      {/* Background decoration in theme style */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#0091FF]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 right-10 w-[400px] h-[400px] bg-[#0091FF]/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Primary Header */}
      <header className="h-16 bg-white border-b border-slate-200 sticky top-0 z-40 px-4 md:px-8 flex items-center justify-between shrink-0">
        <div className="max-w-7xl w-full mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#0091FF] rounded flex items-center justify-center text-white shrink-0">
              <svg viewBox="0 0 24 24" className="w-5 h-5 text-white fill-current"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9v-2h2v2zm0-4H9V7h2v5zm4 4h-2v-2h2v2zm0-4h-2V7h2v5z"/></svg>
            </div>
            <div>
              <h1 className="text-lg md:text-xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
                UNICEF <span className="font-normal text-slate-500">VoiceLab</span>
                <span className="hidden sm:inline text-xs font-mono font-semibold text-[#0091FF] bg-[#F0F7FF] border border-[#0091FF]/20 px-2 py-0.5 rounded ml-2">
                  AI Ad Studio
                </span>
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-4 sm:gap-6">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-600 uppercase tracking-widest">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> System Active
            </div>
            <div className="hidden sm:block h-6 w-px bg-slate-200"></div>
            <span className="hidden sm:inline text-xs font-mono text-slate-500">24kHz Monofónico</span>
          </div>
        </div>
      </header>

      {/* Error Banner */}
      {errorMessage && (
        <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 text-sm flex items-start gap-3 justify-between max-w-7xl mx-auto w-full my-3 rounded-lg shadow-sm">
          <div className="flex items-center gap-2.5">
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
            <span>{errorMessage}</span>
          </div>
          <button 
            onClick={() => setErrorMessage(null)}
            className="text-red-600 hover:text-red-900 font-bold text-xs uppercase tracking-wider cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Editor & configuration (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          
          {/* Section 1: Campaign details */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col gap-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="font-bold text-xs tracking-wider uppercase text-slate-400 flex items-center gap-2">
                <span className="flex items-center justify-center w-5 h-5 text-xs bg-[#F0F7FF] border border-[#0091FF]/30 text-[#0091FF] rounded-full font-bold">1</span>
                Fundraising Campaign Causes
              </h2>
              <span className="text-xs text-slate-400 font-medium">Humanitarian Guidelines</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Select UNICEF Cause</label>
                <select
                  value={selectedCampaignId}
                  onChange={(e) => handleCampaignChange(e.target.value)}
                  className="bg-white border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0091FF] appearance-none text-slate-800 font-medium cursor-pointer"
                >
                  {CAMPAIGNS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Ad Duration</label>
                <select
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="bg-white border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0091FF] appearance-none text-slate-800 font-medium cursor-pointer"
                >
                  <option value="15s">15 seconds (Social Media)</option>
                  <option value="30s">30 seconds (Standard Spot)</option>
                  <option value="60s">60 seconds (Journalistic Report)</option>
                </select>
              </div>
            </div>

            {selectedCampaignId === "custom" ? (
              <div className="flex flex-col gap-1.5 mt-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Specify Cause or Story (AI)</label>
                <textarea
                  value={customObjective}
                  onChange={(e) => setCustomObjective(e.target.value)}
                  placeholder="e.g. Children affected by natural disasters in Central America needing temporary shelters and urgent hygiene kits..."
                  className="bg-white border border-slate-300 rounded-lg p-3 text-xs focus:outline-none focus:ring-2 focus:ring-[#0091FF] h-20 text-slate-800 font-sans"
                />
              </div>
            ) : (
              <div className="bg-[#F0F7FF] border border-[#0091FF]/10 p-4 rounded-lg text-xs text-slate-600 flex items-start gap-2.5">
                <Info className="w-4 h-4 text-[#0091FF] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-[#0091FF] uppercase tracking-wider text-[10px] block mb-1">Campaign Objective:</span>
                  <span className="leading-relaxed text-slate-700">{CAMPAIGNS.find(c => c.id === selectedCampaignId)?.objective}</span>
                </div>
              </div>
            )}
          </div>

          {/* Section 2: Accent Selection */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="font-bold text-xs tracking-wider uppercase text-slate-400 flex items-center gap-2">
                <span className="flex items-center justify-center w-5 h-5 text-xs bg-[#F0F7FF] border border-[#0091FF]/30 text-[#0091FF] rounded-full font-bold">2</span>
                Region & Accent / Dialect
              </h2>
              <span className="text-xs text-slate-400 font-medium font-mono uppercase bg-slate-100 px-2 py-0.5 rounded text-[10px]">
                {accent}
              </span>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Select Dialect / Accent</label>
              <div className="relative">
                <select
                  value={accent}
                  onChange={(e) => setAccent(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded-lg p-3 pr-10 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0091FF] appearance-none cursor-pointer"
                >
                  {["English", "Portuguese", "Spanish"].map((lang) => (
                    <optgroup key={lang} label={lang}>
                      {ACCENTS.filter((acc) => acc.language === lang).map((acc) => (
                        <option key={acc.id} value={acc.id}>
                          {acc.flag} {acc.name}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3.5 pointer-events-none text-slate-400">
                  <Languages className="w-4 h-4 text-[#0091FF]" />
                </div>
              </div>
            </div>

            {/* Linguistic Register Selection */}
            <div className="flex flex-col gap-2 border-t border-slate-100 pt-3">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center justify-between">
                <span>Accent Register / Style</span>
                <span className="text-[9px] font-bold text-[#0091FF] bg-[#F0F7FF] border border-[#0091FF]/15 px-2 py-0.5 rounded uppercase font-mono">
                  {registerStyle}
                </span>
              </label>
              
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: "vernacular", title: "Vernacular", label: "Colloquial & Warm" },
                  { id: "refined", title: "Refined", label: "Polished & Clear" },
                  { id: "formal", title: "Formal", label: "Solemn & Official" }
                ].map((reg) => {
                  const isActive = registerStyle === reg.id;
                  return (
                    <button
                      key={reg.id}
                      type="button"
                      onClick={() => setRegisterStyle(reg.id)}
                      className={`text-center p-2 rounded-lg border transition-all cursor-pointer flex flex-col items-center justify-center gap-0.5 ${
                        isActive
                          ? "bg-[#F0F7FF] border-[#0091FF] text-[#0091FF] shadow-sm"
                          : "border-slate-200 bg-white hover:border-slate-300 text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      <span className="text-xs font-bold block">{reg.title}</span>
                      <span className={`text-[8px] block leading-tight font-medium ${isActive ? "text-[#0091FF]" : "text-slate-400"}`}>
                        {reg.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected Accent Detail Card */}
            {(() => {
              const currentAccent = ACCENTS.find(a => a.id === accent);
              if (!currentAccent) return null;
              return (
                <div className="bg-slate-50 border border-slate-100 p-3.5 rounded-lg text-xs text-slate-600 flex items-start gap-2.5">
                  <span className="text-2xl shrink-0 leading-none mt-0.5">{currentAccent.flag}</span>
                  <div>
                    <span className="font-bold text-slate-700 block text-[10px] uppercase tracking-wider mb-0.5">
                      {currentAccent.name} Characteristics
                    </span>
                    <span className="leading-relaxed text-slate-500 font-medium">{currentAccent.desc}</span>
                  </div>
                </div>
              );
            })()}

            <p className="text-[11px] text-slate-500 font-sans italic leading-relaxed">
              * The selected dialect/accent will adapt verb conjugations and vocabulary to sound completely local and natural.
            </p>
          </div>

          {/* Section 3: Script Input, Generation & Adaptation */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="font-bold text-xs tracking-wider uppercase text-slate-400 flex items-center gap-2">
                <span className="flex items-center justify-center w-5 h-5 text-xs bg-[#F0F7FF] border border-[#0091FF]/30 text-[#0091FF] rounded-full font-bold">3</span>
                Narrative Script
              </h2>
              <div className="flex items-center gap-2">
                <button
                  onClick={copyScriptToClipboard}
                  className="p-1.5 hover:bg-slate-50 text-slate-500 hover:text-slate-800 rounded-md transition-colors flex items-center gap-1 text-xs cursor-pointer"
                  title="Copiar guion al portapapeles"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
                  <span className="font-semibold">{copied ? "Copiado" : "Copiar"}</span>
                </button>
              </div>
            </div>

            <div className="relative">
              <textarea
                value={scriptText}
                onChange={(e) => setScriptText(e.target.value)}
                placeholder="Escribe el guion aquí..."
                className="w-full bg-white border border-slate-300 rounded-lg p-6 text-base leading-relaxed resize-none focus:outline-none focus:ring-2 focus:ring-[#0091FF] text-slate-700 font-serif h-48"
              />
              
              {/* Overlays / Loading States */}
              <AnimatePresence>
                {isGeneratingScript && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-white/95 rounded-lg flex flex-col items-center justify-center gap-3 border border-slate-200"
                  >
                    <Activity className="w-8 h-8 text-[#0091FF] animate-spin" />
                    <span className="text-xs text-slate-600 font-bold uppercase tracking-wider font-mono">Drafting UNICEF journalistic script...</span>
                  </motion.div>
                )}
                {isAdaptingScript && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-white/95 rounded-lg flex flex-col items-center justify-center gap-3 border border-slate-200"
                  >
                    <Languages className="w-8 h-8 text-[#0091FF] animate-bounce" />
                    <span className="text-xs text-slate-600 font-bold uppercase tracking-wider font-mono">Adapting regional expressions...</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Quick Script Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={adaptAccentOfScript}
                  disabled={isGeneratingScript || isAdaptingScript || isAnalyzingScript || !scriptText.trim()}
                  className="bg-white border border-slate-300 hover:bg-slate-50 disabled:opacity-40 rounded-lg px-3.5 py-2.5 text-xs text-slate-700 font-bold flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <Languages className="w-3.5 h-3.5 text-[#0091FF]" />
                  Adapt Script to {accent}
                </button>

                <button
                  type="button"
                  onClick={generateVoiceoverGuide}
                  disabled={isGeneratingScript || isAdaptingScript || isAnalyzingScript || !scriptText.trim()}
                  className="bg-white border border-[#0091FF]/30 hover:bg-[#F0F7FF] text-[#0091FF] disabled:opacity-40 rounded-lg px-3.5 py-2.5 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  {isAnalyzingScript ? (
                    <Activity className="w-3.5 h-3.5 animate-spin text-[#0091FF]" />
                  ) : (
                    <FileText className="w-3.5 h-3.5 text-[#0091FF]" />
                  )}
                  {isAnalyzingScript ? "Analyzing..." : "Generate Voiceover Guide"}
                </button>
              </div>

              <button
                type="button"
                onClick={generateScriptWithAI}
                disabled={isGeneratingScript || isAdaptingScript || isAnalyzingScript}
                className="bg-[#0091FF] hover:bg-[#0081E6] disabled:opacity-55 text-white font-bold rounded-lg px-4 py-2.5 text-xs flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Generate Script with AI
              </button>
            </div>
          </div>

          {/* Section 4: Narrative speech settings */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col gap-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="font-bold text-xs tracking-wider uppercase text-slate-400 flex items-center gap-2">
                <span className="flex items-center justify-center w-5 h-5 text-xs bg-[#F0F7FF] border border-[#0091FF]/30 text-[#0091FF] rounded-full font-bold">4</span>
                Voice Configuration
              </h2>
              <span className="text-xs text-slate-400 font-medium">Synthesizer Settings</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              
              {/* Select Locutor */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                  <Volume2 className="w-4 h-4 text-[#0091FF]" />
                  Speaker / Voice Profile
                </label>
                <div className="flex items-center gap-2">
                  <select
                    value={selectedVoice}
                    onChange={(e) => setSelectedVoice(e.target.value)}
                    className="flex-1 min-w-0 bg-white border border-slate-300 rounded-lg px-3 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-[#0091FF] text-slate-800 font-medium cursor-pointer"
                  >
                    <optgroup label={`Female Voices (${VOICES.filter(v => v.gender === "Female").length})`}>
                      {VOICES.filter((v) => v.gender === "Female").map((v) => (
                        <option key={v.id} value={v.id}>
                          {v.name}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label={`Male Voices (${VOICES.filter(v => v.gender === "Male").length})`}>
                      {VOICES.filter((v) => v.gender === "Male").map((v) => (
                        <option key={v.id} value={v.id}>
                          {v.name}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                  <button
                    type="button"
                    onClick={handlePreviewVoice}
                    disabled={isGeneratingVoice}
                    title={isPlayingPreview ? "Stop voice preview" : `Preview ${selectedVoice} in ${accent}`}
                    className={`shrink-0 px-3 py-2.5 rounded-lg border text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-40 ${
                      isPlayingPreview
                        ? "bg-[#0091FF] border-[#0091FF] text-white shadow-sm"
                        : isLoadingPreview
                        ? "bg-[#F0F7FF] border-[#0091FF]/40 text-[#0091FF]"
                        : "bg-[#F0F7FF] hover:bg-[#0091FF] border-[#0091FF]/30 text-[#0091FF] hover:text-white"
                    }`}
                  >
                    {isLoadingPreview ? (
                      <>
                        <Activity className="w-3.5 h-3.5 animate-spin" />
                        <span>Loading</span>
                      </>
                    ) : isPlayingPreview ? (
                      <>
                        <Pause className="w-3.5 h-3.5 fill-current" />
                        <span>Stop</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Preview</span>
                      </>
                    )}
                  </button>
                </div>
                <span className="text-[10px] text-slate-400 font-sans leading-relaxed">
                  {VOICES.find(v => v.id === selectedVoice)?.desc}
                </span>
              </div>

              {/* Tone Preset */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                  <Sliders className="w-4 h-4 text-[#0091FF]" />
                  Emotional Tone Focus
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: "journalistic", label: "Journalistic" },
                    { id: "dramatic", label: "Solemn" },
                    { id: "hopeful", label: "Hopeful" },
                    { id: "balanced", label: "Balanced" },
                  ].map((preset) => {
                    const isActive = tonePreset === preset.id;
                    return (
                      <button
                        key={preset.id}
                        onClick={() => setTonePreset(preset.id)}
                        className={`text-center px-2.5 py-2 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                          isActive
                            ? "bg-[#F0F7FF] border-[#0091FF] text-[#0091FF] shadow-sm"
                            : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 border-t border-slate-100 pt-4">
              
              {/* Rhythm / Pacing */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center justify-between">
                  <span>Speech Tempo / Pace</span>
                  <span className="text-[10px] font-bold text-[#0091FF] bg-[#F0F7FF] px-2 py-0.5 rounded uppercase">
                    {speedPreset === "fast" ? "Urgent" : speedPreset === "slow" ? "Solemn" : "Standard"}
                  </span>
                </label>
                <div className="grid grid-cols-3 gap-2 mt-1">
                  {[
                    { id: "slow", label: "Solemn" },
                    { id: "normal", label: "Standard" },
                    { id: "fast", label: "Urgent" },
                  ].map((speed) => {
                    const isActive = speedPreset === speed.id;
                    return (
                      <button
                        key={speed.id}
                        onClick={() => setSpeedPreset(speed.id)}
                        className={`py-2 px-1 rounded-lg text-xs font-bold border text-center transition-all cursor-pointer ${
                          isActive
                            ? "border-2 border-[#0091FF] bg-[#F0F7FF] text-slate-900"
                            : "border-slate-200 bg-white text-slate-500 hover:bg-slate-50"
                        }`}
                      >
                        {speed.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Emotional Intensity Slider */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center justify-between">
                  <span>Urgency Intensity</span>
                  <span className="text-[10px] font-bold text-[#0091FF] bg-[#F0F7FF] px-2 py-0.5 rounded uppercase">
                    {intensitySlider === "high" ? "Impactful" : intensitySlider === "low" ? "Intimate" : "Firm"}
                  </span>
                </label>
                <div className="grid grid-cols-3 gap-2 mt-1">
                  {[
                    { id: "low", label: "Intimate" },
                    { id: "standard", label: "Firm" },
                    { id: "high", label: "Impactful" },
                  ].map((int) => {
                    const isActive = intensitySlider === int.id;
                    return (
                      <button
                        key={int.id}
                        onClick={() => setIntensitySlider(int.id)}
                        className={`py-2 px-1 rounded-lg text-xs font-bold border text-center transition-all cursor-pointer ${
                          isActive
                            ? "border-2 border-[#0091FF] bg-[#F0F7FF] text-slate-900"
                            : "border-slate-200 bg-white text-slate-500 hover:bg-slate-50"
                        }`}
                      >
                        {int.label}
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* GENERATE BUTTON */}
            <div className="mt-2 pt-2 border-t border-slate-100">
              <button
                onClick={generateVoiceover}
                disabled={isGeneratingVoice || isGeneratingScript || isAdaptingScript || !scriptText.trim()}
                className="w-full bg-[#0091FF] hover:bg-[#0081E6] disabled:bg-slate-200 disabled:text-slate-400 disabled:opacity-50 text-white font-bold py-3.5 px-4 rounded-xl shadow-md shadow-[#0091FF]/10 flex items-center justify-center gap-2 transition-all text-sm uppercase tracking-wider cursor-pointer"
              >
                {isGeneratingVoice ? (
                  <>
                    <Activity className="w-5 h-5 animate-spin" />
                    <span>Synthesizing Emotional Voiceover...</span>
                  </>
                ) : (
                  <>
                    <Volume1 className="w-5 h-5 fill-current text-white" />
                    <span>Generate Voiceover ({accent})</span>
                  </>
                )}
              </button>
            </div>

          </div>

        </div>

        {/* Right Column: Audio Recording Control, Analysis, History (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          {/* Section 1: The Mixing Studio / Playback Glowing Box */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col gap-4 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#0091FF]/5 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="font-bold text-xs tracking-wider uppercase text-slate-400 flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isPlaying ? "bg-[#0091FF]" : "bg-slate-400"}`}></span>
                  <span className={`relative inline-flex rounded-full h-2 w-2 ${isPlaying ? "bg-[#0091FF]" : "bg-slate-400"}`}></span>
                </span>
                Studio Mixer & Player
              </h2>
              <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest">Master Out</span>
            </div>

            {/* Glowing Digital Equalizer */}
            <div className="bg-slate-900 border border-slate-800 rounded-lg p-4 flex flex-col items-center justify-center relative min-h-[160px] overflow-hidden">
              <canvas 
                ref={canvasRef} 
                width={360} 
                height={120} 
                className="w-full max-w-[380px] h-[120px]"
              />

              {!audioUrl && !isGeneratingVoice && (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-4 bg-slate-900 text-center gap-2">
                  <VolumeX className="w-7 h-7 text-slate-500" />
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">No audio loaded</p>
                    <p className="text-[10px] text-slate-500 mt-0.5 font-medium">Generate a voiceover to play the narration</p>
                  </div>
                </div>
              )}

              {isGeneratingVoice && (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-4 bg-slate-900 text-center gap-3">
                  <div className="flex gap-1 items-end justify-center h-8">
                    <span className="w-1.5 bg-[#0091FF] animate-pulse h-6 rounded-full" style={{ animationDelay: '0.1s' }} />
                    <span className="w-1.5 bg-[#0091FF]/80 animate-pulse h-8 rounded-full" style={{ animationDelay: '0.3s' }} />
                    <span className="w-1.5 bg-[#0091FF]/50 animate-pulse h-4 rounded-full" style={{ animationDelay: '0.5s' }} />
                    <span className="w-1.5 bg-[#0091FF]/30 animate-pulse h-7 rounded-full" style={{ animationDelay: '0.2s' }} />
                  </div>
                  <div className="animate-pulse flex flex-col gap-1">
                    <p className="text-xs font-bold text-[#0091FF] uppercase tracking-widest font-mono">Modulating Human Voice...</p>
                    <p className="text-[10px] text-slate-400 font-medium">Adjusting {tonePreset} tone and journalistic urgency</p>
                  </div>
                </div>
              )}
            </div>

            {/* Invisible native audio tag */}
            {audioUrl && (
              <audio 
                ref={audioPlayerRef} 
                src={audioUrl} 
                preload="auto"
              />
            )}

            {/* Timeline slider */}
            <div className="flex flex-col gap-1">
              <input
                type="range"
                min={0}
                max={audioDuration || 100}
                value={currentTime}
                disabled={!audioUrl}
                onChange={handleProgressBarChange}
                className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#0091FF] disabled:opacity-30 disabled:cursor-not-allowed"
              />
              <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono mt-1 font-bold">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(audioDuration)}</span>
              </div>
            </div>

            {/* Player controls */}
            <div className="flex items-center justify-between gap-2 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
              
              {/* Playback speed */}
              <div className="flex items-center gap-1">
                <span className="text-[10px] text-slate-500 uppercase font-mono font-bold tracking-wider mr-1">Speed:</span>
                {[1.0, 1.2, 1.4].map((speed) => (
                  <button
                    key={speed}
                    onClick={() => setPlaybackSpeed(speed)}
                    disabled={!audioUrl}
                    className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold transition-colors cursor-pointer ${
                      playbackSpeed === speed
                        ? "bg-[#F0F7FF] text-[#0091FF] border border-[#0091FF]/20"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    {speed.toFixed(1)}x
                  </button>
                ))}
              </div>

              {/* Main Play buttons */}
              <div className="flex items-center gap-2">
                <button
                  onClick={stopAudio}
                  disabled={!audioUrl}
                  className="p-2 hover:bg-slate-200 text-slate-500 hover:text-slate-800 rounded-lg disabled:opacity-35 transition-colors cursor-pointer"
                  title="Stop"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  onClick={togglePlay}
                  disabled={!audioUrl}
                  className="p-3 bg-[#0091FF] hover:bg-[#0081E6] text-white rounded-full disabled:bg-slate-200 disabled:opacity-45 transition-all shadow-sm cursor-pointer"
                  title={isPlaying ? "Pause" : "Play"}
                >
                  {isPlaying ? <Pause className="w-5 h-5 fill-current text-white" /> : <Play className="w-5 h-5 fill-current text-white stroke-[2.5]" />}
                </button>
              </div>

              {/* Volume / Mute */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  disabled={!audioUrl}
                  className="p-1.5 text-slate-500 hover:text-slate-800 rounded-md transition-colors cursor-pointer"
                >
                  {isMuted || volume === 0 ? <VolumeX className="w-4 h-4 text-slate-400" /> : <Volume2 className="w-4 h-4" />}
                </button>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={isMuted ? 0 : volume}
                  onChange={handleVolumeChange}
                  disabled={!audioUrl}
                  className="w-14 h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#0091FF] disabled:opacity-30"
                />
              </div>

            </div>

            {/* Download Hub */}
            {audioUrl && (
              <a
                href={audioUrl}
                download={`UNICEF_Voiceover_${selectedVoice}_${accent}.wav`}
                className="w-full bg-slate-900 hover:bg-slate-800 py-3 px-4 rounded-lg font-bold text-xs text-white flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <Download className="w-4 h-4 text-[#0091FF]" />
                Download Professional Voiceover (.WAV)
              </a>
            )}

          </div>

          {/* Section 2: AI Script Analysis, Emphasis & Breathing markers */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col gap-4">
            {!scriptAnalysis ? (
              <div className="text-center py-8 text-slate-400 flex flex-col items-center justify-center gap-2.5">
                <FileText className="w-8 h-8 text-slate-300" />
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">No Voiceover Guide yet</p>
                  <p className="text-[10px] text-slate-400 max-w-[240px] mx-auto mt-1 mb-4 leading-normal">
                    Analyze your manually written script or click 'Generate Guide' to create custom stress marks, pauses, and tone details.
                  </p>
                  <button
                    type="button"
                    onClick={generateVoiceoverGuide}
                    disabled={isAnalyzingScript || !scriptText.trim()}
                    className="bg-[#0091FF] hover:bg-[#0081E6] text-white font-bold rounded px-4 py-2 text-xs uppercase tracking-wider transition-all disabled:opacity-40 cursor-pointer"
                  >
                    {isAnalyzingScript ? "Analyzing script..." : "Generate Guide Now"}
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h3 className="font-bold text-xs tracking-wider uppercase text-slate-400 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#0091FF]" />
                    Voiceover Guide
                  </h3>
                  <div className="flex items-center gap-3">
                    {/* Direct Re-generate Button inside the Section */}
                    <button
                      type="button"
                      onClick={generateVoiceoverGuide}
                      disabled={isAnalyzingScript || !scriptText.trim()}
                      className="p-1.5 hover:bg-slate-100 text-[#0091FF] rounded transition-colors text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 cursor-pointer disabled:opacity-45"
                      title="Re-analyze script to generate a fresh voiceover guide"
                    >
                      {isAnalyzingScript ? (
                        <>
                          <Activity className="w-3.5 h-3.5 animate-spin" />
                          <span>Generating...</span>
                        </>
                      ) : (
                        <>
                          <RefreshCw className="w-3.5 h-3.5" />
                          <span>Re-generate</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        if (isEditingGuide) {
                          // Finishing edit: parse raw text back into emphasisWords array
                          const parsed = emphasisInputValue.split(",").map(w => w.trim()).filter(Boolean);
                          updateAnalysisField("emphasisWords", parsed);
                        } else {
                          // Entering edit mode: initialize/sync input text state
                          setEmphasisInputValue(scriptAnalysis.emphasisWords?.join(", ") || "");
                        }
                        setIsEditingGuide(!isEditingGuide);
                      }}
                      className="p-1.5 hover:bg-slate-100 text-slate-500 hover:text-[#0091FF] rounded transition-colors text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 cursor-pointer"
                    >
                      {isEditingGuide ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Finish Edit</span>
                        </>
                      ) : (
                        <>
                          <FileEdit className="w-3.5 h-3.5 text-[#0091FF]" />
                          <span>Edit Guide</span>
                        </>
                      )}
                    </button>
                    <span className="text-[10px] bg-slate-100 px-2.5 py-1 rounded font-mono font-bold text-slate-600 uppercase">
                      {scriptAnalysis.wordCount} words
                    </span>
                  </div>
                </div>

                {isEditingGuide ? (
                  <div className="flex flex-col gap-4 text-xs">
                    {/* Word count & Duration edit */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="flex flex-col gap-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Word Count</label>
                        <input
                          type="number"
                          value={scriptAnalysis.wordCount}
                          onChange={(e) => updateAnalysisField("wordCount", parseInt(e.target.value) || 0)}
                          className="bg-white border border-slate-300 rounded p-2 text-xs font-bold text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#0091FF]"
                        />
                      </div>
                      <div className="flex flex-col gap-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Est. Duration (sec)</label>
                        <input
                          type="number"
                          value={scriptAnalysis.estimatedDurationSeconds}
                          onChange={(e) => updateAnalysisField("estimatedDurationSeconds", parseInt(e.target.value) || 0)}
                          className="bg-white border border-slate-300 rounded p-2 text-xs font-bold text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#0091FF]"
                        />
                      </div>
                    </div>

                    {/* Emphasis Words */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-slate-500 font-bold uppercase text-[10px] tracking-wider">Key Emphasis Points (comma separated):</label>
                      <input
                        type="text"
                        value={emphasisInputValue}
                        onChange={(e) => setEmphasisInputValue(e.target.value)}
                        placeholder="e.g. nutrition, children, save a life"
                        className="w-full bg-white border border-slate-300 rounded p-2 text-xs font-medium text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#0091FF]"
                      />
                    </div>

                    {/* Emotional Heatmap */}
                    <div className="flex flex-col gap-1.5 border-t border-slate-100 pt-3">
                      <label className="text-slate-500 font-bold uppercase text-[10px] tracking-wider">Emotional Curve:</label>
                      <textarea
                        value={scriptAnalysis.emotionsHeatmap}
                        onChange={(e) => updateAnalysisField("emotionsHeatmap", e.target.value)}
                        rows={2}
                        className="w-full bg-white border border-slate-300 rounded p-2 text-xs text-slate-700 leading-relaxed focus:outline-none focus:ring-1 focus:ring-[#0091FF] resize-none"
                      />
                    </div>

                    {/* Breathing Markers */}
                    <div className="flex flex-col gap-1.5 border-t border-slate-100 pt-3">
                      <label className="text-slate-500 font-bold uppercase text-[10px] tracking-wider">Breathing Guide & Pauses:</label>
                      <textarea
                        value={scriptAnalysis.breathingMarkers}
                        onChange={(e) => updateAnalysisField("breathingMarkers", e.target.value)}
                        rows={2}
                        className="w-full bg-white border border-slate-300 rounded p-2 text-xs text-slate-700 font-mono leading-relaxed bg-slate-50 focus:outline-none focus:ring-1 focus:ring-[#0091FF] resize-none"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col gap-4 text-xs">
                    
                    {/* Emphasis Words */}
                    <div className="flex flex-col gap-1.5">
                      <span className="text-slate-500 font-bold uppercase text-[10px] tracking-wider">Key Emphasis Points:</span>
                      <div className="flex flex-wrap gap-1.5 mt-0.5">
                        {scriptAnalysis.emphasisWords && scriptAnalysis.emphasisWords.length > 0 ? (
                          scriptAnalysis.emphasisWords.map((word, i) => (
                            <span key={i} className="px-2.5 py-1 bg-[#F0F7FF] border border-[#0091FF]/10 text-[#0091FF] rounded font-bold">
                              "{word}"
                            </span>
                          ))
                        ) : (
                          <span className="text-slate-400 italic">No emphasis words set yet. Click Edit Guide to add.</span>
                        )}
                      </div>
                    </div>

                    {/* Emotional Heatmap */}
                    <div className="flex flex-col gap-1.5 border-t border-slate-100 pt-3">
                      <span className="text-slate-500 font-bold uppercase text-[10px] tracking-wider">Emotional Curve:</span>
                      <p className="text-slate-600 leading-relaxed font-sans text-xs">
                        {scriptAnalysis.emotionsHeatmap || "No emotional curve set yet."}
                      </p>
                    </div>

                    {/* Breathing Markers */}
                    <div className="flex flex-col gap-1.5 border-t border-slate-100 pt-3">
                      <span className="text-slate-500 font-bold uppercase text-[10px] tracking-wider">Breathing Guide & Pauses:</span>
                      <p className="text-slate-600 leading-relaxed font-sans text-xs italic bg-slate-50 border border-slate-200 p-3 rounded-lg">
                        {scriptAnalysis.breathingMarkers || "No breathing markers set yet."}
                      </p>
                    </div>

                  </div>
                )}
              </>
            )}
          </div>

          {/* Section 3: Generation History (saved in localStorage) */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-xs tracking-wider uppercase text-slate-400 flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#0091FF]" />
                History ({history.length})
              </h3>
              {history.length > 0 && (
                <button
                  onClick={() => {
                    setHistory([]);
                    localStorage.removeItem("unicef_voiceovers_history");
                  }}
                  className="text-[10px] text-red-500 hover:text-red-700 transition-colors font-bold uppercase tracking-wider cursor-pointer"
                >
                  Clear all
                </button>
              )}
            </div>

            {history.length === 0 ? (
              <div className="text-center py-8 text-slate-400 flex flex-col items-center justify-center gap-2">
                <Radio className="w-8 h-8 text-slate-300 animate-pulse" />
                <div>
                  <p className="text-xs font-bold text-slate-500">No recordings yet</p>
                  <p className="text-[10px] text-slate-400 max-w-[200px] mx-auto mt-0.5">Finished voiceovers will be saved locally in this browser.</p>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-3 max-h-[280px] overflow-y-auto pr-1">
                {history.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => loadHistoryItem(item)}
                    className="bg-slate-50 hover:bg-[#F0F7FF] border border-slate-200 hover:border-[#0091FF]/30 rounded-lg p-4 flex flex-col gap-2.5 cursor-pointer transition-all relative group"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                          <span className="text-[9px] font-bold text-[#0091FF] bg-[#F0F7FF] border border-[#0091FF]/10 px-1.5 py-0.5 rounded">
                            {item.accent}
                          </span>
                          {item.registerStyle && (
                            <span className="text-[9px] font-bold text-slate-600 bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded capitalize">
                              {item.registerStyle}
                            </span>
                          )}
                          <span className="text-[10px] font-bold text-slate-500">
                            Voice: {item.voiceName}
                          </span>
                        </div>
                        <h4 className="text-xs font-bold text-slate-800 truncate max-w-[180px]">
                          {item.objectiveName}
                        </h4>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <span className="text-[9px] font-mono text-slate-400 font-bold">{item.date}</span>
                        <button
                          onClick={(e) => deleteFromHistory(item.id, e)}
                          className="p-1 hover:bg-slate-200 text-slate-400 hover:text-red-500 rounded transition-colors cursor-pointer"
                          title="Remove from history"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed italic">
                      "{item.script}"
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

      </main>

      {/* Footer Block */}
      <footer className="bg-white border-t border-slate-200 mt-16 py-8 px-6 text-center text-xs text-slate-500 flex flex-col gap-2.5">
        <div className="flex items-center justify-center gap-2">
          <HeartHandshake className="w-4 h-4 text-[#0091FF]" />
          <span className="font-bold text-slate-700 uppercase tracking-widest text-[10px]">UNICEF Ad Voice Studio</span>
        </div>
        <p className="max-w-xl mx-auto leading-relaxed text-slate-500 font-medium">
          Agile voiceover generator with journalistic style, high emotional impact, and social urgency to optimize the engagement of global humanitarian campaigns.
        </p>
        <p className="text-[10px] text-slate-600 mt-2 font-mono">
          Powered by Google Gemini TTS & Gemini Flash • © 2026 UNICEF Ad Studio
        </p>
      </footer>

    </div>
  );
}
