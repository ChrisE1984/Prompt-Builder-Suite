import { useState } from "react";
import { PromptPreview } from "./PromptPreview";
import { videoTemplates } from "@/data/videoTemplates";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Switch } from "@/components/ui/switch";
import { Wand2 } from "lucide-react";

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
];

const lensTypes = [
  "Spherical",
  "Anamorphic 1.33x",
  "Anamorphic 1.5x",
  "Anamorphic 2x",
  "Ultra Panavision 2.39x",
  "Vintage / classic spherical",
  "Vintage anamorphic (flare-heavy)",
];

const focalLengths = [
  "14mm",
  "18mm",
  "21mm",
  "24mm",
  "25mm",
  "28mm",
  "28mm anamorphic",
  "35mm",
  "40mm",
  "40mm anamorphic",
  "50mm",
  "50mm anamorphic",
  "75mm",
  "85mm",
  "100mm",
  "135mm",
  "200mm",
];

const apertures = [
  "f/1.2",
  "f/1.4",
  "f/1.8",
  "f/2",
  "f/2.8",
  "f/4",
  "f/5.6",
  "f/8",
  "f/11",
  "f/16",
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

const filmGrains = [
  "None",
  "Subtle",
  "Medium",
  "Heavy",
  "Extreme / Super 8 style",
];

const vignettes = [
  "None",
  "Subtle",
  "Strong",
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
  filmGrain?: string;
  vignette?: string;
  colorSpace?: string;
  audioMood?: string;
  customNotes?: string;
  motionSmoothingOff: boolean;
  hfrOff: boolean;
  hfrOn: boolean;
  lensFlares: boolean;
  practicalLights: boolean;
  handheldShake: boolean;
};

const defaultState: VideoState = {
  motionSmoothingOff: true,
  hfrOff: false,
  hfrOn: false,
  lensFlares: false,
  practicalLights: false,
  handheldShake: false,
};

export function VideoPromptBuilder() {
  const [state, setState] = useState<VideoState>(defaultState);

  const update = (key: keyof VideoState, value: string | boolean) =>
    setState((s) => ({ ...s, [key]: value }));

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
    if (state.filmGrain && state.filmGrain !== "None") lookParts.push(`${state.filmGrain.toLowerCase()} film grain`);
    if (state.vignette && state.vignette !== "None") lookParts.push(`${state.vignette.toLowerCase()} vignette`);
    if (lookParts.length > 0) parts.push(`Look: ${lookParts.join(", ")}`);

    const flagParts: string[] = [];
    if (state.motionSmoothingOff) flagParts.push("no motion smoothing, no frame interpolation");
    if (state.hfrOff && !state.hfrOn) flagParts.push("no HFR soap-opera effect");
    if (state.hfrOn) flagParts.push("high frame rate — fluid and hyper-real");
    if (state.lensFlares) flagParts.push("practical lens flares");
    if (state.practicalLights) flagParts.push("practical lights visible in frame");
    if (state.handheldShake) flagParts.push("handheld with natural camera shake");
    if (flagParts.length > 0) parts.push(flagParts.join(", "));

    if (state.audioMood) parts.push(`Audio mood: ${state.audioMood}`);
    if (state.customNotes) parts.push(state.customNotes);

    return parts.filter(Boolean).join(". ").trim();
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
                <div className="space-y-2">
                  <Label>Lens Type</Label>
                  <Select value={state.lensType || ""} onValueChange={(v) => update("lensType", v)}>
                    <SelectTrigger data-testid="select-lens-type"><SelectValue placeholder="Select..." /></SelectTrigger>
                    <SelectContent>
                      {lensTypes.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                  {state.lensType && state.lensType.startsWith("Anamorphic") && (
                    <p className="text-xs text-muted-foreground mt-1">
                      Anamorphic lenses produce characteristic horizontal oval bokeh and streaky horizontal lens flares.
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
                <div className="space-y-2">
                  <Label>Aspect Ratio</Label>
                  <Select value={state.aspectRatio || ""} onValueChange={(v) => update("aspectRatio", v)}>
                    <SelectTrigger data-testid="select-aspect-ratio"><SelectValue placeholder="Select..." /></SelectTrigger>
                    <SelectContent>
                      {aspectRatios.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                  {state.lensType && state.lensType.startsWith("Anamorphic") && !state.aspectRatio && (
                    <p className="text-xs text-amber-500 mt-1">
                      Tip: select an aspect ratio matching your anamorphic squeeze factor.
                    </p>
                  )}
                </div>
              </div>
            </section>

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
                <div className="space-y-2">
                  <Label>Film Grain</Label>
                  <Select value={state.filmGrain || ""} onValueChange={(v) => update("filmGrain", v)}>
                    <SelectTrigger data-testid="select-film-grain"><SelectValue placeholder="Select..." /></SelectTrigger>
                    <SelectContent>
                      {filmGrains.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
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

            <section className="space-y-4 bg-card p-6 rounded-xl border border-border">
              <h3 className="text-lg font-semibold border-b border-border pb-2">Playback Flags</h3>
              <p className="text-sm text-muted-foreground -mt-2">
                These switches add explicit technical directives to the prompt — important for AI video generation models that may default to unwanted processing.
              </p>
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-sm">Disable Motion Smoothing</p>
                    <p className="text-xs text-muted-foreground">No frame interpolation, no artificial smoothing</p>
                  </div>
                  <Switch
                    data-testid="toggle-motion-smoothing"
                    checked={state.motionSmoothingOff}
                    onCheckedChange={(v) => update("motionSmoothingOff", v)}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-sm">Disable HFR Soap-Opera Effect</p>
                    <p className="text-xs text-muted-foreground">Explicitly reject the hyper-smooth high-frame-rate look</p>
                  </div>
                  <Switch
                    data-testid="toggle-hfr-off"
                    checked={state.hfrOff}
                    onCheckedChange={(v) => update("hfrOff", v)}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-sm">Enable HFR (High Frame Rate)</p>
                    <p className="text-xs text-muted-foreground">Fluid, hyper-real motion — suitable for action and sports</p>
                  </div>
                  <Switch
                    data-testid="toggle-hfr-on"
                    checked={state.hfrOn}
                    onCheckedChange={(v) => update("hfrOn", v)}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-sm">Practical Lens Flares</p>
                    <p className="text-xs text-muted-foreground">Allow organic in-camera lens flares — no digital compositing</p>
                  </div>
                  <Switch
                    data-testid="toggle-lens-flares"
                    checked={state.lensFlares}
                    onCheckedChange={(v) => update("lensFlares", v)}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-sm">Practical Lights Visible</p>
                    <p className="text-xs text-muted-foreground">Lamps, candles, and light sources visible in frame</p>
                  </div>
                  <Switch
                    data-testid="toggle-practical-lights"
                    checked={state.practicalLights}
                    onCheckedChange={(v) => update("practicalLights", v)}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-sm">Handheld Camera Shake</p>
                    <p className="text-xs text-muted-foreground">Natural handheld movement — verité / documentary feel</p>
                  </div>
                  <Switch
                    data-testid="toggle-handheld"
                    checked={state.handheldShake}
                    onCheckedChange={(v) => update("handheldShake", v)}
                  />
                </div>
              </div>
            </section>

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
