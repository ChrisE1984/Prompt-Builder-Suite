import { useState } from "react";
import { PromptPreview } from "./PromptPreview";
import { imageTemplates } from "@/data/imageTemplates";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Checkbox } from "@/components/ui/checkbox";
import { Wand2 } from "lucide-react";

const subjectTypes = ["Portrait / Person", "Animal / Creature", "Landscape / Nature", "Architecture / Building", "Abstract / Concept", "Food / Still Life", "Vehicle / Machine", "Sci-fi / Fantasy scene", "Urban / Cityscape", "Interior / Room"];
const timesOfDay = ["Dawn / Sunrise", "Morning", "Midday", "Golden hour", "Sunset", "Blue hour / Dusk", "Night", "Midnight", "Timeless / Undefined"];
const primaryStyles = ["Photorealistic", "Cinematic photography", "Oil painting", "Watercolor", "Digital art", "Anime / Manga", "Comic book / Graphic novel", "Concept art", "Impressionist", "Surrealist", "Minimalist", "Art Deco", "Baroque", "Pixel art", "Pencil sketch / Charcoal", "3D render"];
const movements = ["Contemporary / Modern", "Vintage / Retro", "Renaissance", "Victorian", "1920s Art Deco", "Mid-century Modern", "Cyberpunk", "Steampunk", "Vaporwave", "Cottagecore", "Dark fantasy"];
const shotTypes = ["Full body", "Half body / Medium shot", "Close-up / Portrait", "Extreme close-up (macro)", "Aerial / Bird's eye view", "Worm's eye view (low angle)", "Dutch angle", "Over-the-shoulder", "Wide establishing shot", "Panoramic"];
const cameraLenses = ["85mm portrait", "35mm wide", "50mm standard", "24mm wide-angle", "200mm telephoto", "Fisheye", "Tilt-shift", "Macro lens"];
const depthsOfField = ["Shallow (blurred background)", "Deep (all in focus)", "Selective focus", "Extreme bokeh"];
const lightingStyles = ["Natural soft light", "Dramatic chiaroscuro", "Golden hour glow", "Neon / Colored light", "Studio lighting", "Rim / Back light", "Moonlight / Moonlit", "Fog / Haze", "Dappled light through trees", "Underwater caustics", "Bioluminescent", "Candlelight / Fire"];
const moods = ["Epic / Heroic", "Mysterious / Eerie", "Peaceful / Serene", "Melancholic / Lonely", "Joyful / Vibrant", "Tense / Dramatic", "Romantic", "Dark / Ominous", "Whimsical / Dreamlike", "Gritty / Raw"];
const colorPalettes = ["Warm (golds, ambers, reds)", "Cool (blues, teals, purples)", "Monochromatic", "Complementary contrast", "Muted / Desaturated", "Neon / Vivid", "Pastel / Soft", "Black and white", "Sepia / Vintage", "Earthy tones"];
const detailLevels = ["Highly detailed", "Intricate fine details", "Simplified / Stylized", "Painterly / Loose", "Photorealistic skin texture"];
const qualityTagsList = ["masterpiece", "best quality", "highly detailed", "8K resolution", "sharp focus", "professional", "award-winning", "trending on ArtStation"];
const negativePresetsList = ["ugly", "blurry", "low quality", "deformed", "extra limbs", "bad anatomy", "watermark", "text", "signature", "jpeg artifacts", "noise", "overexposed", "underexposed"];

export function ImagePromptBuilder() {
  const [state, setState] = useState<any>({
    qualityTags: qualityTagsList,
    negativeTags: []
  });

  const generatePrompt = () => {
    const parts = [];
    if (state.subjectDescription) parts.push(state.subjectDescription);
    if (state.scene) parts.push(state.scene);
    if (state.timeOfDay) parts.push(state.timeOfDay);
    if (state.primaryStyle) parts.push(state.primaryStyle);
    if (state.artistReference) parts.push(state.artistReference);
    if (state.movement) parts.push(state.movement);
    if (state.shotType) parts.push(state.shotType);
    if (state.cameraLens) parts.push(state.cameraLens);
    if (state.depthOfField) parts.push(state.depthOfField);
    if (state.lightingStyle) parts.push(state.lightingStyle);
    if (state.mood) parts.push(state.mood);
    if (state.colorPalette) parts.push(state.colorPalette);
    if (state.detailLevel) parts.push(state.detailLevel);
    if (state.qualityTags?.length > 0) parts.push(state.qualityTags.join(", "));
    
    let prompt = parts.filter(Boolean).join(", ");
    
    const negatives = [];
    if (state.negativeTags?.length > 0) negatives.push(state.negativeTags.join(", "));
    if (state.customNegatives) negatives.push(state.customNegatives);
    
    if (negatives.length > 0 && prompt.length > 0) {
      prompt += `\n\nNegative prompt: ${negatives.join(", ")}`;
    } else if (negatives.length > 0) {
      prompt = `Negative prompt: ${negatives.join(", ")}`;
    }
    
    return prompt.trim();
  };

  const update = (key: string, value: any) => setState((s: any) => ({ ...s, [key]: value }));
  
  const toggleArrayItem = (key: string, item: string) => {
    setState((s: any) => {
      const arr = s[key] || [];
      if (arr.includes(item)) return { ...s, [key]: arr.filter((x: string) => x !== item) };
      return { ...s, [key]: [...arr, item] };
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full max-w-[1600px] mx-auto p-4 lg:p-8">
      <div className="lg:col-span-7 flex flex-col gap-6">
        
        <div className="flex gap-4 overflow-x-auto pb-4 snap-x">
          {imageTemplates.map(t => (
            <Card 
              key={t.id} 
              className="p-4 cursor-pointer hover:border-primary shrink-0 transition-colors bg-card"
              onClick={() => setState({ ...t.config, qualityTags: qualityTagsList, negativeTags: [] })}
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
              <h3 className="text-lg font-semibold border-b border-border pb-2">Subject & Scene</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Subject Type</Label>
                    <Select value={state.subjectType || ""} onValueChange={(v) => update("subjectType", v)}>
                      <SelectTrigger><SelectValue placeholder="Select..."/></SelectTrigger>
                      <SelectContent>
                        {subjectTypes.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Time of Day</Label>
                    <Select value={state.timeOfDay || ""} onValueChange={(v) => update("timeOfDay", v)}>
                      <SelectTrigger><SelectValue placeholder="Select..."/></SelectTrigger>
                      <SelectContent>
                        {timesOfDay.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Subject Description</Label>
                  <Input placeholder="e.g., a lone astronaut, a white wolf, a baroque cathedral..." value={state.subjectDescription || ""} onChange={e => update('subjectDescription', e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Scene/Environment</Label>
                  <Input placeholder="e.g., in a misty forest, on a neon-lit street, floating in deep space..." value={state.scene || ""} onChange={e => update('scene', e.target.value)} />
                </div>
              </div>
            </section>

            <section className="space-y-4 bg-card p-6 rounded-xl border border-border">
              <h3 className="text-lg font-semibold border-b border-border pb-2">Art Style</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Primary Style</Label>
                  <Select value={state.primaryStyle || ""} onValueChange={(v) => update("primaryStyle", v)}>
                    <SelectTrigger><SelectValue placeholder="Select..."/></SelectTrigger>
                    <SelectContent>
                      {primaryStyles.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Movement/Era</Label>
                  <Select value={state.movement || ""} onValueChange={(v) => update("movement", v)}>
                    <SelectTrigger><SelectValue placeholder="Select..."/></SelectTrigger>
                    <SelectContent>
                      {movements.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>Artist Reference</Label>
                  <Input placeholder="e.g., in the style of Monet, Greg Rutkowski..." value={state.artistReference || ""} onChange={e => update('artistReference', e.target.value)} />
                </div>
              </div>
            </section>

            <section className="space-y-4 bg-card p-6 rounded-xl border border-border">
              <h3 className="text-lg font-semibold border-b border-border pb-2">Composition & Camera</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Shot Type</Label>
                  <Select value={state.shotType || ""} onValueChange={(v) => update("shotType", v)}>
                    <SelectTrigger><SelectValue placeholder="Select..."/></SelectTrigger>
                    <SelectContent>
                      {shotTypes.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Camera Lens</Label>
                  <Select value={state.cameraLens || ""} onValueChange={(v) => update("cameraLens", v)}>
                    <SelectTrigger><SelectValue placeholder="Select..."/></SelectTrigger>
                    <SelectContent>
                      {cameraLenses.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>Depth of Field</Label>
                  <Select value={state.depthOfField || ""} onValueChange={(v) => update("depthOfField", v)}>
                    <SelectTrigger><SelectValue placeholder="Select..."/></SelectTrigger>
                    <SelectContent>
                      {depthsOfField.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </section>

            <section className="space-y-4 bg-card p-6 rounded-xl border border-border">
              <h3 className="text-lg font-semibold border-b border-border pb-2">Lighting & Mood</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Lighting Style</Label>
                  <Select value={state.lightingStyle || ""} onValueChange={(v) => update("lightingStyle", v)}>
                    <SelectTrigger><SelectValue placeholder="Select..."/></SelectTrigger>
                    <SelectContent>
                      {lightingStyles.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Mood/Atmosphere</Label>
                  <Select value={state.mood || ""} onValueChange={(v) => update("mood", v)}>
                    <SelectTrigger><SelectValue placeholder="Select..."/></SelectTrigger>
                    <SelectContent>
                      {moods.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </section>

            <section className="space-y-4 bg-card p-6 rounded-xl border border-border">
              <h3 className="text-lg font-semibold border-b border-border pb-2">Color & Quality</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="space-y-2">
                  <Label>Color Palette</Label>
                  <Select value={state.colorPalette || ""} onValueChange={(v) => update("colorPalette", v)}>
                    <SelectTrigger><SelectValue placeholder="Select..."/></SelectTrigger>
                    <SelectContent>
                      {colorPalettes.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Detail Level</Label>
                  <Select value={state.detailLevel || ""} onValueChange={(v) => update("detailLevel", v)}>
                    <SelectTrigger><SelectValue placeholder="Select..."/></SelectTrigger>
                    <SelectContent>
                      {detailLevels.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Quality Tags</Label>
                <div className="flex flex-wrap gap-3">
                  {qualityTagsList.map(tag => (
                    <div key={tag} className="flex items-center gap-2">
                      <Checkbox 
                        id={`q-${tag}`} 
                        checked={state.qualityTags?.includes(tag)}
                        onCheckedChange={() => toggleArrayItem("qualityTags", tag)}
                      />
                      <label htmlFor={`q-${tag}`} className="text-sm cursor-pointer">{tag}</label>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="space-y-4 bg-card p-6 rounded-xl border border-border">
              <h3 className="text-lg font-semibold border-b border-border pb-2">Negative Prompt</h3>
              <div className="space-y-4">
                <div className="flex flex-wrap gap-3">
                  {negativePresetsList.map(tag => (
                    <div key={tag} className="flex items-center gap-2">
                      <Checkbox 
                        id={`n-${tag}`} 
                        checked={state.negativeTags?.includes(tag)}
                        onCheckedChange={() => toggleArrayItem("negativeTags", tag)}
                      />
                      <label htmlFor={`n-${tag}`} className="text-sm cursor-pointer">{tag}</label>
                    </div>
                  ))}
                </div>
                <div className="space-y-2">
                  <Label>Custom Negatives</Label>
                  <Input placeholder="Additional things to exclude..." value={state.customNegatives || ""} onChange={e => update('customNegatives', e.target.value)} />
                </div>
              </div>
            </section>

          </div>
        </ScrollArea>
      </div>
      <div className="lg:col-span-5">
        <PromptPreview prompt={generatePrompt()} onReset={() => setState({ qualityTags: qualityTagsList, negativeTags: [] })} />
      </div>
    </div>
  );
}