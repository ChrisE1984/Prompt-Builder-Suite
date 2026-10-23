import { useState } from "react";
import { PromptPreview } from "./PromptPreview";
import { videoTemplates } from "@/data/videoTemplates";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { SelectAllButton } from "./SelectAllButton";
import { Wand2, Camera } from "lucide-react";

const shotTypes = [
  "Extreme close-up (ECU)",
  "Close-up (CU)",
  "Medium close-up (MCU)",
  "Medium shot (MS)",
  "Medium wide / cowboy shot",
  "Full shot",
  "Wide shot",
  "Extreme wide / establishing",
  "Aerial / bird's eye",
  "Over-the-shoulder (OTS)",
  "Point of view (POV)",
  "Dutch angle",
  "Two-shot",
];

const cameraMoves = [
  "Static",
  "Dolly in (push in)",
  "Dolly out (pull back)",
  "Dolly zoom / vertigo",
  "Pan left",
  "Pan right",
  "Tilt up",
  "Tilt down",
  "Tracking shot (follow)",
  "Crane / jib rise",
  "Crane / jib descent",
  "Steadicam / smooth follow",
  "Handheld / verité",
  "Slow push in (dolly)",
  "Arc / circular orbit",
  "Whip pan",
  "Truck left",
  "Truck right",
  "Zoom in",
  "Zoom out",
];

const cameraBodies = [
  "ARRI Alexa 35",
  "ARRI Alexa Mini LF",
  "ARRI Alexa LF",
  "RED Komodo 6K",
  "RED V-Raptor XL",
  "Sony Venice 2",
  "Sony FX9",
  "Sony FX6",
  "Blackmagic URSA Mini Pro 12K",
  "Blackmagic Pocket 6K G2",
  "Canon EOS C70",
  "Canon EOS C300 Mark III",
  "Panavision DXL2",
  "Panasonic S5 II",
  "Nikon Z9 — mirrorless hybrid",
  "GoPro Hero 12 — action / POV",
  "DJI Ronin 4D — integrated gimbal",
];

// Grouped lens types
const lensTypeGroups = [
  {
    label: "Spherical — Cinema",
    items: [
      "Cooke S7/i — warm, organic 'Cooke look'",
      "Zeiss Master Prime — clinical sharpness, low flare",
      "Leica Summilux-C — smooth rendering, beautiful bokeh",
      "ARRI Signature Prime — modern neutral cinema",
      "Panavision Primo — classic neutral Hollywood",
      "Sigma Cine Full Frame — high contrast modern",
      "Canon Sumire Prime — gentle rendering, cine tuned",
      "Fujinon Premista — large format, minimal distortion",
    ]
  },
  {
    label: "Spherical — Vintage / Character",
    items: [
      "Cooke Speed Panchro (1930s) — vintage warmth, swirly falloff",
      "Zeiss Super Speed (1970s) — glow wide open, period look",
      "Leica R — warm, slightly veiled, vintage color",
      "Canon K35 — warm rendering, used in Star Wars",
      "Kowa Cine Prominar — sharp center, soft edges",
      "Panavision C-Series vintage — older Hollywood look",
    ]
  },
  {
    label: "Anamorphic — Cinema",
    items: [
      "Panavision Ultra Panavision 70 — 2.76:1 extreme scope",
      "ARRI Master Anamorphic 2x — clinical, minimal character",
      "Panavision Primo Anamorphic 2x — classic scope look",
      "Cooke Anamorphic/i 2x — warm Cooke rendering, scope",
      "Leica Thalia Anamorphic 1.5x — large format, natural",
      "Atlas Orion Anamorphic 2x — blue flare, modern",
      "Caldwell Chameleon 1.5x — oval bokeh, vintage flare",
    ]
  },
  {
    label: "Anamorphic — Vintage / Character",
    items: [
      "Hawk V-Series Vintage '74 2x — heavy character, streak flares",
      "Kowa Anamorphic 2x — classic 1960s oval bokeh",
      "Lomo Anamorphic 2x (Soviet) — heavy distortion, glow",
      "Iscorama 36 1.33x — single focus, warm, budget scope",
      "Bolex Moller 1.5x — vintage oval bokeh, soft edges",
    ]
  },
  {
    label: "Specialty",
    items: [
      "Macro / micro lens — extreme close-up detail",
      "Fisheye 8mm — 180° extreme distortion",
      "Tilt-shift — selective focus plane, miniature effect",
      "Lensbaby — dreamy selective focus",
      "Infrared-converted lens — ethereal glow on foliage",
    ]
  }
];

const focalLengths = [
  "10mm",
  "14mm",
  "16mm",
  "18mm",
  "21mm",
  "24mm",
  "25mm",
  "28mm",
  "28mm anamorphic",
  "32mm",
  "35mm",
  "40mm",
  "40mm anamorphic",
  "47mm",
  "50mm",
  "50mm anamorphic",
  "65mm",
  "75mm",
  "75mm anamorphic",
  "85mm",
  "100mm",
  "135mm",
  "150mm",
  "200mm",
  "300mm",
];

const apertures = [
  "f/0.95 — extreme low light",
  "f/1.2 — very wide open",
  "f/1.4 — wide open",
  "f/1.8 — near wide open",
  "f/2 — open, creamy bokeh",
  "f/2.8 — standard portrait",
  "f/4 — moderate depth",
  "f/5.6 — balanced",
  "f/8 — deep focus",
  "f/11 — near total focus",
  "f/16 — total depth of field",
];

const aspectRatios = [
  "16:9 (1.78:1) — standard HD",
  "1.85:1 — flat theatrical",
  "2.39:1 (Scope) — anamorphic widescreen",
  "2.76:1 — Ultra Panavision",
  "4:3 — classic / Academy",
  "1.33:1 — anamorphic 1.33x desqueezed",
  "1.5:1 — anamorphic 1.5x desqueezed",
  "2:1 — univisium",
  "1:1 — square",
  "9:16 — vertical / mobile",
  "2.40:1 — DCI scope",
  "2.20:1 — 70mm Todd-AO",
];

const frameRates = [
  "12fps — ultra-cinematic / dreamlike",
  "16fps — silent film / vintage",
  "18fps — classic film / home movie",
  "23.976fps — NTSC cinema standard",
  "24fps — film / cinematic standard",
  "25fps — PAL / European cinema",
  "29.97fps — NTSC broadcast",
  "30fps — broadcast / streaming",
  "48fps — HFR (Peter Jackson style)",
  "60fps — smooth / sports / action",
  "120fps — super slow motion",
  "240fps — extreme slow motion",
];

const shutterAngles = [
  "45° — very sharp / staccato motion",
  "90° — sharp motion blur / action",
  "120° — slightly soft motion",
  "144° — moderate motion blur",
  "172.8° — standard cinematic",
  "180° — classic cinematic motion blur",
  "270° — dreamy / painterly motion",
  "360° — maximum motion blur / ghosting",
];

const colorGrades = [
  "Natural / clean",
  "Warm golden / amber",
  "Cold blue / arctic",
  "Teal and orange / high contrast",
  "Desaturated / bleach bypass",
  "High contrast black and white",
  "Vintage / cross-processed",
  "Soft pastel / low contrast",
  "Vivid / saturated",
  "Golden hour / warm",
  "Warm / slightly desaturated",
];

const visualStyles = [
  "Narrative cinema",
  "Documentary / observational",
  "Commercial / advertising",
  "Music video",
  "Action / thriller",
  "Arthouse / experimental",
  "Epic / cinematic",
  "Horror / psychological",
  "Romance / drama",
  "News / journalistic",
  "Nature / wildlife",
];

const grainStyles = [
  "None — clean digital",
  "Fine grain — ISO 100–200 / studio clean",
  "Light grain — ISO 400 / overcast day",
  "Medium grain — ISO 800 / indoor available light",
  "Heavy grain — ISO 1600 / low light",
  "Very heavy grain — ISO 3200+ / near dark",
  "8mm / Super 8 — chunky, clumpy film grain",
  "16mm film — classic indie documentary texture",
  "35mm Kodak 5219 — fine-grained high-speed stock",
  "35mm Kodak 5207 — warm, rich midtones",
  "35mm Kodak Vision3 500T — pushed, gritty",
  "35mm Fuji Eterna 500 — cool, neutral film stock",
  "Grainy VHS / analog video — composite noise",
  "Digital chroma noise — colored high-ISO speckle",
  "Halftone dot pattern — printed / comic feel",
];

const lensFlareStyles = [
  "None",
  "Subtle organic flare — soft, barely-there",
  "Anamorphic horizontal streak — blue",
  "Anamorphic horizontal streak — golden",
  "Anamorphic horizontal streak — white",
  "Multiple anamorphic streaks — overlapping",
  "Sun starburst / diffraction spikes",
  "Vintage lens bloom — glowing highlight edges",
  "Prism / rainbow dispersion",
  "Orbs and ghost reflections",
  "J.J. Abrams style — heavy, deliberate flares",
  "Practical backlight flare",
  "Cooke lens glow — soft warm veil wide open",
  "Hawk vintage 2x streak — heavy character flare",
];

const vignettes = [
  "None",
  "Subtle",
  "Strong",
  "Hard vignette — letterbox border feel",
];

const colorSpaces = [
  "Rec.709 — standard HD",
  "LogC3 — ARRI log",
  "S-Log3 — Sony log",
  "V-Log — Panasonic log",
  "RAW — unprocessed",
  "ACES — Academy Color Encoding",
  "DCI-P3 — theatrical",
];

const videoPhotorealismTagGroups = [
  {
    label: "Human Performance & Authenticity",
    description: "Instructs the model to render real human characteristics in motion rather than smoothed or animated figures.",
    tags: [
      "real human actors",
      "natural facial expressions in motion",
      "realistic skin texture under light",
      "subsurface scattering — light through skin",
      "natural body movement — not motion capture",
      "authentic performance — not posed",
      "realistic eyes and catch lights",
      "natural hair movement",
      "real clothing texture and wrinkle physics",
      "visible breath in cold air",
      "micro-expressions",
    ],
  },
  {
    label: "Cinematography Authenticity",
    description: "Grounds the footage in real-world production — naming real equipment pushes AI video models toward photographic results.",
    tags: [
      "shot on 35mm film",
      "shot on ARRI Alexa — cinema quality",
      "shot on RED cinema camera",
      "Steadicam — organic handheld stabilization",
      "natural lens breathing when focusing",
      "realistic depth of field falloff",
      "lens distortion at wide focal lengths",
      "chromatic aberration at edges",
      "natural vignetting",
      "practical light sources in frame",
      "real location — not a set",
      "environmental sound design",
    ],
  },
  {
    label: "Realism Reinforcers",
    description: "Direct instructions that fight the AI's default tendency toward computer-generated smoothness and synthetic looks.",
    tags: [
      "not CGI",
      "not animated",
      "not VFX",
      "not rendered",
      "no motion smoothing",
      "no uncanny valley faces",
      "no plastic skin",
      "no artificial smoothing",
      "no digital noise reduction artifacts",
      "photorealistic footage",
      "indistinguishable from real film",
      "documentary realism",
    ],
  },
  {
    label: "Motion & Time",
    description: "Describe how motion should feel — natural motion has texture that AI often over-smooths.",
    tags: [
      "natural motion blur at 180° shutter",
      "organic camera shake — not digital stabilization",
      "realistic slow motion — optical not interpolated",
      "film-rate motion cadence — 24fps feel",
      "natural subject motion — not sped up",
      "realistic crowd motion in background",
      "ambient environmental movement — leaves, water, smoke",
    ],
  },
];

const videoAntiCGINegatives = [
  "CGI", "animated", "VFX", "rendered", "3D animation",
  "cartoon", "anime", "digital art", "motion capture", "uncanny valley",
  "plastic skin", "artificial", "synthetic", "computer generated",
  "video game cutscene", "deepfake", "AI upscaled", "motion smoothed",
];

type VideoState = {
  sceneDescription?: string;
  shotType?: string;
  cameraMove?: string;
  cameraBody?: string;
  lensType?: string;
  focalLength?: string;
  aperture?: string;
  aspectRatio?: string;
  frameRate?: string;
  shutterAngle?: string;
  colorGrade?: string;
  visualStyle?: string;
  grainStyle?: string;
  lensFlareStyle?: string;
  vignette?: string;
  colorSpace?: string;
  audioMood?: string;
  customNotes?: string;
  motionSmoothingOff: boolean;
  hfrOff: boolean;
  hfrOn: boolean;
  practicalLights: boolean;
  handheldShake: boolean;
  photorealismTags?: string[];
  antiCGINegatives?: string[];
};

type VideoTagField = "photorealismTags" | "antiCGINegatives";

const defaultState: VideoState = {
  motionSmoothingOff: true,
  hfrOff: false,
  hfrOn: false,
  practicalLights: false,
  handheldShake: false,
};

export function VideoPromptBuilder() {
  const [state, setState] = useState<VideoState>(defaultState);
  const photorealismSectionTagGroups: { key: VideoTagField; tags: string[] }[] = [
    { key: "photorealismTags", tags: videoPhotorealismTagGroups.flatMap((group) => group.tags) },
    { key: "antiCGINegatives", tags: videoAntiCGINegatives },
  ];
  const playbackFlagValues = [
    state.motionSmoothingOff,
    state.hfrOff,
    state.hfrOn,
    state.practicalLights,
    state.handheldShake,
  ];
  const allPlaybackFlagsSelected = playbackFlagValues.every(Boolean);

  const update = (key: keyof VideoState, value: string | boolean) =>
    setState((s) => ({ ...s, [key]: value }));
  const toggleAllPlaybackFlags = () => {
    const enabled = !allPlaybackFlagsSelected;
    setState((s) => ({
      ...s,
      motionSmoothingOff: enabled,
      hfrOff: enabled,
      hfrOn: enabled,
      practicalLights: enabled,
      handheldShake: enabled,
    }));
  };

  const toggleArrayItem = (key: keyof VideoState, item: string) => {
    setState((s) => {
      const arr = (s[key] as string[]) || [];
      if (arr.includes(item)) return { ...s, [key]: arr.filter((x) => x !== item) };
      return { ...s, [key]: [...arr, item] };
    });
  };

  const selectAllGroup = (key: keyof VideoState, tags: string[]) => {
    setState((s) => {
      const arr: string[] = (s[key] as string[]) || [];
      const allSelected = tags.every((t) => arr.includes(t));
      if (allSelected) return { ...s, [key]: arr.filter((t) => !tags.includes(t)) };
      return { ...s, [key]: [...arr, ...tags.filter((t) => !arr.includes(t))] };
    });
  };

  const areAllTagSetsSelected = (groups: { key: VideoTagField; tags: string[] }[]) =>
    groups.every(({ key, tags }) => tags.every((tag) => (state[key] || []).includes(tag)));

  const toggleTagSets = (groups: { key: VideoTagField; tags: string[] }[]) => {
    const selected = !areAllTagSetsSelected(groups);
    setState((s) => {
      const updates: Partial<VideoState> = {};
      for (const { key, tags } of groups) {
        const current = s[key] || [];
        const next = selected
          ? [...current, ...tags.filter((tag) => !current.includes(tag))]
          : current.filter((tag) => !tags.includes(tag));
        if (key === "photorealismTags") updates.photorealismTags = next;
        else updates.antiCGINegatives = next;
      }
      return { ...s, ...updates };
    });
  };

  const generatePrompt = () => {
    const parts: string[] = [];

    if (state.sceneDescription) parts.push(state.sceneDescription);

    const shotParts: string[] = [];
    if (state.shotType) shotParts.push(state.shotType);
    if (state.cameraMove) shotParts.push(state.cameraMove);
    if (shotParts.length > 0) parts.push(`Shot: ${shotParts.join(", ")}`);

    const cameraParts: string[] = [];
    if (state.cameraBody) cameraParts.push(state.cameraBody);
    if (state.lensType) cameraParts.push(`${state.lensType} lens`);
    if (state.focalLength) cameraParts.push(state.focalLength);
    if (state.aperture) cameraParts.push(state.aperture);
    if (cameraParts.length > 0) parts.push(`Camera: ${cameraParts.join(", ")}`);

    if (state.aspectRatio) parts.push(`Aspect ratio: ${state.aspectRatio}`);
    if (state.frameRate) parts.push(`Frame rate: ${state.frameRate}`);
    if (state.shutterAngle) parts.push(`Shutter angle: ${state.shutterAngle}`);
    if (state.colorSpace) parts.push(`Color space: ${state.colorSpace}`);

    const lookParts: string[] = [];
    if (state.visualStyle) lookParts.push(state.visualStyle);
    if (state.colorGrade) lookParts.push(`${state.colorGrade} grade`);
    if (state.grainStyle && state.grainStyle !== "None — clean digital") lookParts.push(state.grainStyle);
    if (state.lensFlareStyle && state.lensFlareStyle !== "None") lookParts.push(state.lensFlareStyle);
    if (state.vignette && state.vignette !== "None") lookParts.push(`${state.vignette.toLowerCase()} vignette`);
    if (lookParts.length > 0) parts.push(`Look: ${lookParts.join(", ")}`);

    const flagParts: string[] = [];
    if (state.motionSmoothingOff) flagParts.push("no motion smoothing, no frame interpolation");
    if (state.hfrOff && !state.hfrOn) flagParts.push("no HFR soap-opera effect");
    if (state.hfrOn) flagParts.push("high frame rate — fluid and hyper-real");
    if (state.practicalLights) flagParts.push("practical lights visible in frame");
    if (state.handheldShake) flagParts.push("handheld with natural camera shake");
    if (flagParts.length > 0) parts.push(flagParts.join(", "));

    if (state.photorealismTags?.length) parts.push(`Realism: ${state.photorealismTags.join(", ")}`);

    if (state.audioMood) parts.push(`Audio mood: ${state.audioMood}`);
    if (state.customNotes) parts.push(state.customNotes);

    let prompt = parts.filter(Boolean).join(". ").trim();

    if (state.antiCGINegatives?.length) {
      prompt += `\n\nNegative prompt: ${state.antiCGINegatives.join(", ")}`;
    }

    return prompt;
  };

  const handleReset = () => setState(defaultState);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full max-w-[1600px] mx-auto p-4 lg:p-8">
      <div className="lg:col-span-7 flex flex-col gap-6">

        <div className="flex gap-4 overflow-x-auto pb-4 snap-x">
          {videoTemplates.map((t) => (
            <Card
              key={t.id}
              className="p-4 cursor-pointer hover:border-primary shrink-0 transition-colors bg-card"
              onClick={() => setState({ ...defaultState, ...t.config })}
              data-testid={`template-${t.id}`}
            >
              <div className="flex items-center gap-2">
                <Wand2 className="w-4 h-4 text-primary" />
                <span className="font-medium whitespace-nowrap">{t.title}</span>
              </div>
            </Card>
          ))}
        </div>

        <ScrollArea className="h-[calc(100vh-14rem)] pr-4">
          <div className="space-y-8 pb-12">

            {/* Scene & Shot */}
            <section className="space-y-4 bg-card p-6 rounded-xl border border-border">
              <h3 className="text-lg font-semibold border-b border-border pb-2">Scene & Shot</h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="scene-description">Scene Description</Label>
                  <Textarea
                    id="scene-description"
                    data-testid="input-scene-description"
                    placeholder="e.g., a lone detective walking through a rain-soaked alley at night..."
                    value={state.sceneDescription || ""}
                    onChange={(e) => update("sceneDescription", e.target.value)}
                    rows={3}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Shot Type</Label>
                    <Select value={state.shotType || ""} onValueChange={(v) => update("shotType", v)}>
                      <SelectTrigger data-testid="select-shot-type"><SelectValue placeholder="Select..." /></SelectTrigger>
                      <SelectContent>
                        {shotTypes.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Camera Move</Label>
                    <Select value={state.cameraMove || ""} onValueChange={(v) => update("cameraMove", v)}>
                      <SelectTrigger data-testid="select-camera-move"><SelectValue placeholder="Select..." /></SelectTrigger>
                      <SelectContent>
                        {cameraMoves.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </section>

            {/* Camera & Lens */}
            <section className="space-y-4 bg-card p-6 rounded-xl border border-border">
              <h3 className="text-lg font-semibold border-b border-border pb-2">Camera & Lens</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2 md:col-span-2">
                  <Label>Camera Body</Label>
                  <Select value={state.cameraBody || ""} onValueChange={(v) => update("cameraBody", v)}>
                    <SelectTrigger data-testid="select-camera-body"><SelectValue placeholder="Select..." /></SelectTrigger>
                    <SelectContent>
                      {cameraBodies.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>Lens Type</Label>
                  <Select value={state.lensType || ""} onValueChange={(v) => update("lensType", v)}>
                    <SelectTrigger data-testid="select-lens-type"><SelectValue placeholder="Select..." /></SelectTrigger>
                    <SelectContent className="max-h-80">
                      {lensTypeGroups.map((group) => (
                        <>
                          <SelectItem key={`group-${group.label}`} value={`__group_${group.label}`} disabled className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2 py-1 mt-1">
                            {group.label}
                          </SelectItem>
                          {group.items.map((item) => (
                            <SelectItem key={item} value={item}>{item}</SelectItem>
                          ))}
                        </>
                      ))}
                    </SelectContent>
                  </Select>
                  {state.lensType?.toLowerCase().includes("anamorphic") && (
                    <p className="text-xs text-muted-foreground mt-1">
                      Anamorphic lenses produce characteristic oval bokeh and horizontal streak flares. Select a matching aspect ratio below.
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label>Focal Length</Label>
                  <Select value={state.focalLength || ""} onValueChange={(v) => update("focalLength", v)}>
                    <SelectTrigger data-testid="select-focal-length"><SelectValue placeholder="Select..." /></SelectTrigger>
                    <SelectContent>
                      {focalLengths.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Aperture</Label>
                  <Select value={state.aperture || ""} onValueChange={(v) => update("aperture", v)}>
                    <SelectTrigger data-testid="select-aperture"><SelectValue placeholder="Select..." /></SelectTrigger>
                    <SelectContent>
                      {apertures.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>Aspect Ratio</Label>
                  <Select value={state.aspectRatio || ""} onValueChange={(v) => update("aspectRatio", v)}>
                    <SelectTrigger data-testid="select-aspect-ratio"><SelectValue placeholder="Select..." /></SelectTrigger>
                    <SelectContent>
                      {aspectRatios.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                  {state.lensType?.toLowerCase().includes("anamorphic") && !state.aspectRatio && (
                    <p className="text-xs text-amber-500 mt-1">
                      Tip: select an aspect ratio matching your anamorphic squeeze factor.
                    </p>
                  )}
                </div>
              </div>
            </section>

            {/* Lens Flare & Grain */}
            <section className="space-y-4 bg-card p-6 rounded-xl border border-border">
              <h3 className="text-lg font-semibold border-b border-border pb-2">Lens Flare & Grain</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Lens Flare Style</Label>
                  <Select value={state.lensFlareStyle || ""} onValueChange={(v) => update("lensFlareStyle", v)}>
                    <SelectTrigger data-testid="select-lens-flare"><SelectValue placeholder="None" /></SelectTrigger>
                    <SelectContent className="max-h-72">
                      {lensFlareStyles.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                  {state.lensFlareStyle?.toLowerCase().includes("anamorphic") && (
                    <p className="text-xs text-muted-foreground mt-1">Pairs best with an anamorphic lens selection above.</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label>Film Grain / Texture</Label>
                  <Select value={state.grainStyle || ""} onValueChange={(v) => update("grainStyle", v)}>
                    <SelectTrigger data-testid="select-grain-style"><SelectValue placeholder="None" /></SelectTrigger>
                    <SelectContent className="max-h-72">
                      <SelectItem value="__group_digital" disabled className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2 py-1">Digital</SelectItem>
                      {grainStyles.slice(0, 6).map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                      <SelectItem value="__group_film" disabled className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2 py-1 mt-1">Film Stocks</SelectItem>
                      {grainStyles.slice(6, 12).map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                      <SelectItem value="__group_analog" disabled className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2 py-1 mt-1">Analog & Alternative</SelectItem>
                      {grainStyles.slice(12).map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </section>

            {/* Technical Settings */}
            <section className="space-y-4 bg-card p-6 rounded-xl border border-border">
              <h3 className="text-lg font-semibold border-b border-border pb-2">Technical Settings</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2 md:col-span-2">
                  <Label>Frame Rate</Label>
                  <Select value={state.frameRate || ""} onValueChange={(v) => update("frameRate", v)}>
                    <SelectTrigger data-testid="select-frame-rate"><SelectValue placeholder="Select..." /></SelectTrigger>
                    <SelectContent>
                      {frameRates.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>Shutter Angle</Label>
                  <Select value={state.shutterAngle || ""} onValueChange={(v) => update("shutterAngle", v)}>
                    <SelectTrigger data-testid="select-shutter-angle"><SelectValue placeholder="Select..." /></SelectTrigger>
                    <SelectContent>
                      {shutterAngles.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>Color Space / Log Format</Label>
                  <Select value={state.colorSpace || ""} onValueChange={(v) => update("colorSpace", v)}>
                    <SelectTrigger data-testid="select-color-space"><SelectValue placeholder="Select..." /></SelectTrigger>
                    <SelectContent>
                      {colorSpaces.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </section>

            {/* Look & Style */}
            <section className="space-y-4 bg-card p-6 rounded-xl border border-border">
              <h3 className="text-lg font-semibold border-b border-border pb-2">Look & Style</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Visual Style</Label>
                  <Select value={state.visualStyle || ""} onValueChange={(v) => update("visualStyle", v)}>
                    <SelectTrigger data-testid="select-visual-style"><SelectValue placeholder="Select..." /></SelectTrigger>
                    <SelectContent>
                      {visualStyles.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Color Grade</Label>
                  <Select value={state.colorGrade || ""} onValueChange={(v) => update("colorGrade", v)}>
                    <SelectTrigger data-testid="select-color-grade"><SelectValue placeholder="Select..." /></SelectTrigger>
                    <SelectContent>
                      {colorGrades.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>Vignette</Label>
                  <Select value={state.vignette || ""} onValueChange={(v) => update("vignette", v)}>
                    <SelectTrigger data-testid="select-vignette"><SelectValue placeholder="Select..." /></SelectTrigger>
                    <SelectContent>
                      {vignettes.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </section>

            {/* Photorealism Enhancers */}
            <section className="space-y-5 bg-card p-6 rounded-xl border-2 border-primary/40">
              <div className="flex items-start gap-3">
                <Camera className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-lg font-semibold">Photorealism Enhancers</h3>
                    <SelectAllButton
                      allSelected={areAllTagSetsSelected(photorealismSectionTagGroups)}
                      groupLabel="photorealism enhancer options"
                      onClick={() => toggleTagSets(photorealismSectionTagGroups)}
                    />
                  </div>
                  <p className="text-sm text-muted-foreground mt-0.5">
                    AI video models default to synthetic-looking output. These tags push the model toward real film texture, natural human motion, and genuine cinematography — away from the uncanny valley.
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                {videoPhotorealismTagGroups.map((group) => {
                  const allSelected = group.tags.every((t) => state.photorealismTags?.includes(t));
                  return (
                    <div key={group.label} className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{group.label}</span>
                          {group.description && (
                            <p className="text-xs text-muted-foreground mt-0.5">{group.description}</p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => selectAllGroup("photorealismTags", group.tags)}
                          className="text-xs text-primary hover:underline shrink-0"
                        >
                          {allSelected ? "Deselect all" : "Select all"}
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {group.tags.map((tag) => (
                          <div key={tag} className="flex items-center gap-1.5">
                            <Checkbox
                              id={`vpr-${tag}`}
                              checked={state.photorealismTags?.includes(tag) || false}
                              onCheckedChange={() => toggleArrayItem("photorealismTags", tag)}
                            />
                            <label htmlFor={`vpr-${tag}`} className="text-sm cursor-pointer whitespace-nowrap">{tag}</label>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="border-t border-border pt-4 space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Anti-CGI Negatives</p>
                    <p className="text-xs text-muted-foreground mt-0.5">Add to the negative prompt to block animated, VFX, and computer-generated looks</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => selectAllGroup("antiCGINegatives", videoAntiCGINegatives)}
                    className="text-xs text-primary hover:underline shrink-0"
                  >
                    {videoAntiCGINegatives.every((t) => state.antiCGINegatives?.includes(t)) ? "Deselect all" : "Select all"}
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {videoAntiCGINegatives.map((tag) => (
                    <div key={tag} className="flex items-center gap-1.5">
                      <Checkbox
                        id={`vcgi-${tag}`}
                        checked={state.antiCGINegatives?.includes(tag) || false}
                        onCheckedChange={() => toggleArrayItem("antiCGINegatives", tag)}
                      />
                      <label htmlFor={`vcgi-${tag}`} className="text-sm cursor-pointer whitespace-nowrap text-destructive/80">{tag}</label>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Playback Flags */}
            <section className="space-y-4 bg-card p-6 rounded-xl border border-border">
              <h3 className="text-lg font-semibold border-b border-border pb-2">Playback Flags</h3>
              <p className="text-sm text-muted-foreground -mt-2">
                These switches add explicit technical directives — important for AI video models that may default to unwanted processing.
              </p>
              <div className="flex justify-end">
                <SelectAllButton
                  allSelected={allPlaybackFlagsSelected}
                  groupLabel="playback flags"
                  onClick={toggleAllPlaybackFlags}
                />
              </div>
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-sm">Disable Motion Smoothing</p>
                    <p className="text-xs text-muted-foreground">No frame interpolation, no artificial smoothing</p>
                  </div>
                  <Switch data-testid="toggle-motion-smoothing" checked={state.motionSmoothingOff} onCheckedChange={(v) => update("motionSmoothingOff", v)} />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-sm">Disable HFR Soap-Opera Effect</p>
                    <p className="text-xs text-muted-foreground">Explicitly reject the hyper-smooth high-frame-rate look</p>
                  </div>
                  <Switch data-testid="toggle-hfr-off" checked={state.hfrOff} onCheckedChange={(v) => update("hfrOff", v)} />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-sm">Enable HFR (High Frame Rate)</p>
                    <p className="text-xs text-muted-foreground">Fluid, hyper-real motion — suitable for action and sports</p>
                  </div>
                  <Switch data-testid="toggle-hfr-on" checked={state.hfrOn} onCheckedChange={(v) => update("hfrOn", v)} />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-sm">Practical Lights Visible</p>
                    <p className="text-xs text-muted-foreground">Lamps, candles, and light sources visible in frame</p>
                  </div>
                  <Switch data-testid="toggle-practical-lights" checked={state.practicalLights} onCheckedChange={(v) => update("practicalLights", v)} />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-sm">Handheld Camera Shake</p>
                    <p className="text-xs text-muted-foreground">Natural handheld movement — verité / documentary feel</p>
                  </div>
                  <Switch data-testid="toggle-handheld" checked={state.handheldShake} onCheckedChange={(v) => update("handheldShake", v)} />
                </div>
              </div>
            </section>

            {/* Audio & Notes */}
            <section className="space-y-4 bg-card p-6 rounded-xl border border-border">
              <h3 className="text-lg font-semibold border-b border-border pb-2">Audio & Notes</h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Audio Mood (optional)</Label>
                  <Select value={state.audioMood || ""} onValueChange={(v) => update("audioMood", v)}>
                    <SelectTrigger data-testid="select-audio-mood"><SelectValue placeholder="Select..." /></SelectTrigger>
                    <SelectContent>
                      {["Ambient / atmospheric", "Cinematic orchestral score", "Diegetic sound only (no music)", "Tense / minimal", "Upbeat / energetic", "Silent"].map((r) => (
                        <SelectItem key={r} value={r}>{r}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="custom-notes">Additional Notes</Label>
                  <Textarea
                    id="custom-notes"
                    data-testid="input-custom-notes"
                    placeholder="Any additional direction, specific references, or technical constraints..."
                    value={state.customNotes || ""}
                    onChange={(e) => update("customNotes", e.target.value)}
                    rows={3}
                  />
                </div>
              </div>
            </section>

          </div>
        </ScrollArea>
      </div>

      <div className="lg:col-span-5">
        <PromptPreview prompt={generatePrompt()} onReset={handleReset} />
      </div>
    </div>
  );
}
