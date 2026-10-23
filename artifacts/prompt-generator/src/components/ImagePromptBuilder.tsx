import { useState } from "react";
import { PromptPreview } from "./PromptPreview";
import { imageTemplates } from "@/data/imageTemplates";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Checkbox } from "@/components/ui/checkbox";
import { Wand2, Camera } from "lucide-react";
import { SelectAllButton } from "./SelectAllButton";

// Grouped subject types
const subjectTypeGroups = [
  {
    label: "People",
    items: [
      "Portrait / Person",
      "Child / Youth",
      "Elder / Aged person",
      "Couple / Romance",
      "Group / Crowd",
      "Athlete / Sports figure",
      "Warrior / Fighter",
      "Dancer",
      "Musician / Performer",
      "Worker / Craftsperson",
      "Fashion model",
      "Silhouette / Shadow figure",
    ],
  },
  {
    label: "Creatures",
    items: [
      "Animal / Creature",
      "Domestic animal / Pet",
      "Wildlife / Wild animal",
      "Bird / Avian",
      "Insect / Bug (macro)",
      "Sea creature / Marine life",
      "Mythical creature (dragon, phoenix)",
      "Monster / Horror creature",
      "Robot / Android / Cyborg",
      "Alien being",
      "Spirit / Ghost / Ethereal entity",
    ],
  },
  {
    label: "Landscapes & Environments",
    items: [
      "Landscape / Nature",
      "Forest / Woodland",
      "Desert / Sand dunes",
      "Mountain / Alpine",
      "Ocean / Beach / Coastline",
      "Jungle / Tropical",
      "Tundra / Arctic / Snow",
      "Cave / Underground",
      "Volcanic / Lava field",
      "Meadow / Prairie / Fields",
      "Swamp / Wetland / Bayou",
      "Aerial / Sky / Cloudscape",
    ],
  },
  {
    label: "Architecture & Structures",
    items: [
      "Architecture / Building",
      "Ancient ruins / Archaeological site",
      "Gothic cathedral / Church",
      "Futuristic city / Megastructure",
      "Japanese temple / Shrine",
      "Skyscraper / Modern city",
      "Cottage / Rustic farmhouse",
      "Castle / Fortress / Stronghold",
      "Bridge / Infrastructure",
      "Abandoned / Decayed building",
      "Underground bunker / Vault",
    ],
  },
  {
    label: "Abstract & Conceptual",
    items: [
      "Abstract / Concept",
      "Geometric abstract",
      "Particle / Energy / Light abstract",
      "Surreal dreamscape",
      "Optical illusion",
      "Emotion / Feeling personified",
      "Symbol / Sigil / Mandala",
      "Fractal / Mathematical pattern",
      "Data visualization / Infographic art",
    ],
  },
  {
    label: "Still Life & Objects",
    items: [
      "Food / Still Life",
      "Food / Cuisine",
      "Flowers / Botanical",
      "Jewelry / Luxury objects",
      "Books / Library / Manuscripts",
      "Technology / Gadgets",
      "Weapons / Armor / Relics",
      "Musical instruments",
      "Potions / Magical objects",
    ],
  },
  {
    label: "Vehicles & Transport",
    items: [
      "Vehicle / Machine",
      "Sports car / Supercar",
      "Spaceship / Spacecraft",
      "Fighter jet / Aircraft",
      "Sailing ship / Tall ship",
      "Motorcycle",
      "Train / Locomotive / Steam engine",
      "Submarine",
      "Futuristic vehicle / Mech",
    ],
  },
  {
    label: "Sci-fi & Fantasy",
    items: [
      "Sci-fi / Fantasy scene",
      "Space nebula / Galaxy",
      "Underwater city / Atlantis",
      "Portal / Dimensional rift",
      "Magical forest / Enchanted wood",
      "Post-apocalyptic wasteland",
      "Cyberpunk alley / Neon city",
      "Floating islands / Sky world",
      "Ancient alien temple",
    ],
  },
  {
    label: "Interiors & Settings",
    items: [
      "Interior / Room",
      "Cozy library / Study",
      "Tavern / Inn / Medieval hall",
      "Laboratory / Workshop",
      "Throne room / Palace hall",
      "Spaceship interior / Control room",
      "Abandoned asylum / Hospital",
      "Luxury penthouse / Modern interior",
      "Underground dungeon / Catacombs",
    ],
  },
  {
    label: "Urban & Cityscape",
    items: [
      "Urban / Cityscape",
      "Rain-soaked street / Noir alley",
      "Market / Bazaar / Street scene",
      "Rooftop / Skyline view",
      "Subway / Underground station",
      "Park / Plaza / Public space",
      "Nightclub / Neon bar scene",
      "Harbor / Docks / Port",
    ],
  },
];

const timesOfDay = ["Dawn / Sunrise", "Morning", "Midday", "Golden hour", "Sunset", "Blue hour / Dusk", "Night", "Midnight", "Timeless / Undefined"];
const seasons = ["Spring — blooming, fresh", "Summer — lush, bright", "Autumn / Fall — golden leaves, warm tones", "Winter — snow, bare trees, cold light"];
const primaryStyles = ["Photorealistic", "Cinematic photography", "Oil painting", "Watercolor", "Digital art", "Anime / Manga", "Comic book / Graphic novel", "Concept art", "Impressionist", "Surrealist", "Minimalist", "Art Deco", "Baroque", "Pixel art", "Pencil sketch / Charcoal", "3D render", "Linocut / Woodblock print", "Gouache", "Pastel drawing", "Ink wash / Sumi-e", "Stained glass", "Collage / Mixed media", "Ukiyo-e / Japanese woodblock", "Flat design / Vector"];
const movements = ["Contemporary / Modern", "Vintage / Retro", "Renaissance", "Victorian", "1920s Art Deco", "Mid-century Modern", "Cyberpunk", "Steampunk", "Vaporwave", "Cottagecore", "Dark fantasy", "Solarpunk", "Dieselpunk", "Atompunk", "Biopunk", "Romanticism", "Gothic", "Bauhaus / Constructivist", "Surrealism", "Pop Art"];
const shotTypes = ["Full body", "Half body / Medium shot", "Close-up / Portrait", "Extreme close-up (macro)", "Aerial / Bird's eye view", "Worm's eye view (low angle)", "Dutch angle", "Over-the-shoulder", "Wide establishing shot", "Panoramic", "Symmetrical / centered", "Rule of thirds", "Frame within frame", "Silhouette against light"];

const cameraLenses = [
  "8mm fisheye — extreme distortion, 180° FOV",
  "10mm rectilinear — ultra wide, minimal distortion",
  "14mm — dramatic ultra wide",
  "16mm — wide environmental",
  "18mm — wide with context",
  "20mm — wide, slight compression",
  "21mm — classic reportage wide",
  "24mm — cinematic wide standard",
  "28mm — street photography classic",
  "35mm — natural perspective, reportage",
  "40mm — slight compression, intimate",
  "50mm — human eye equivalent",
  "75mm — flattering compression",
  "85mm portrait — creamy bokeh, ideal for faces",
  "90mm macro — extreme detail, 1:1 reproduction",
  "100mm macro — insects and tiny subjects",
  "105mm — classic portrait compression",
  "135mm — strong compression, isolated subjects",
  "200mm telephoto — compressed backgrounds",
  "300mm — wildlife, sports",
  "400mm — extreme reach, heavy compression",
  "600mm — distant subjects, astronomy",
  "Tilt-shift 24mm — miniature / selective focus planes",
  "Tilt-shift 45mm — architectural correction",
  "Lensbaby — selective focus, dreamy soft center",
  "Pinhole — extremely soft, painterly, infinite DOF",
  "Anamorphic 1.33x — mild widescreen stretch",
  "Anamorphic 1.5x — moderate scope feel",
  "Anamorphic 2x — full scope, oval bokeh, streak flares",
  "Anamorphic 2x vintage — heavy flare, character",
  "Vintage Helios 44 58mm — swirly bokeh",
  "Vintage Meyer Trioplan 100mm — soap bubble bokeh",
  "Vintage Super Takumar 50mm — warm rendering",
  "Vintage Petzval — extreme swirl, vignette",
  "Leica Summilux 50mm — clinical sharpness, smooth rendering",
  "Zeiss Otus 85mm — razor sharp, clinical",
  "Sigma Art 50mm — modern clinical sharpness",
  "Cooke S4/i 32mm — classic cinema rendering",
];

const aspectRatios = [
  { label: "Square", items: ["1:1 — Square (Instagram, profile, art prints)"] },
  { label: "Landscape / Horizontal", items: [
    "4:3 — Classic landscape / standard print",
    "3:2 — 35mm film / DSLR standard",
    "16:9 — Widescreen / YouTube / monitor",
    "2:1 — Panoramic / letterbox",
    "21:9 — Ultra-wide cinematic scope",
    "3:1 — Extreme panoramic / banner",
    "7:4 — Cinematic / widescreen",
  ]},
  { label: "Portrait / Vertical", items: [
    "3:4 — Classic portrait print",
    "2:3 — 35mm film portrait / DSLR vertical",
    "4:5 — Instagram portrait / editorial",
    "9:16 — Vertical / mobile / Reels / Stories",
    "1:2 — Tall portrait / bookmark",
  ]},
  { label: "Print & Fine Art", items: [
    "5:7 — Fine art portrait print",
    "8:10 — Standard fine art print",
    "11:14 — Gallery print",
    "A4 — International paper (1:√2)",
    "A3 — Large print (1:√2)",
  ]},
];

const depthsOfField = ["Shallow (blurred background)", "Deep (all in focus)", "Selective focus", "Extreme bokeh", "Tilt-shift selective plane", "Near-infrared blur"];
const lightingStyles = ["Natural soft light", "Dramatic chiaroscuro", "Golden hour glow", "Neon / Colored light", "Studio lighting", "Rim / Back light", "Moonlight / Moonlit", "Fog / Haze", "Dappled light through trees", "Underwater caustics", "Bioluminescent", "Candlelight / Fire", "Overcast / Diffused", "Harsh midday sun", "Volumetric / God rays", "Fluorescent / Interior", "Stained glass light", "Firefly / Bokeh lights"];
const moods = ["Epic / Heroic", "Mysterious / Eerie", "Peaceful / Serene", "Melancholic / Lonely", "Joyful / Vibrant", "Tense / Dramatic", "Romantic", "Dark / Ominous", "Whimsical / Dreamlike", "Gritty / Raw", "Nostalgic / Wistful", "Tense / Suspenseful", "Sacred / Spiritual", "Playful / Lighthearted", "Desolate / Abandoned"];
const colorPalettes = ["Warm (golds, ambers, reds)", "Cool (blues, teals, purples)", "Monochromatic", "Complementary contrast", "Muted / Desaturated", "Neon / Vivid", "Pastel / Soft", "Black and white", "Sepia / Vintage", "Earthy tones", "Forest / Muted greens and browns", "Jewel tones (ruby, sapphire, emerald)", "Desert (ochre, sand, terracotta)", "Arctic (ice blue, white, silver)", "Candy / Pastel pop"];
const detailLevels = ["Highly detailed", "Intricate fine details", "Simplified / Stylized", "Painterly / Loose", "Photorealistic skin texture", "Ultra-detailed background", "Detailed fabric and material texture", "Hyper-detailed macro", "Abstract / Gestural"];

const lensFlareStyles = [
  "None",
  "Subtle organic flare — soft, natural",
  "Anamorphic horizontal streak — blue",
  "Anamorphic horizontal streak — golden",
  "Anamorphic horizontal streak — white",
  "Sun starburst / diffraction spikes",
  "Vintage lens bloom — glowing highlight edges",
  "Prism / rainbow dispersion",
  "Orbs and ghost reflections",
  "J.J. Abrams style — heavy deliberate flares",
  "Practical backlight flare",
  "Multiple overlapping flares",
];

const grainStyles = [
  "None — clean digital",
  "Fine grain — ISO 100–200 / studio",
  "Light grain — ISO 400 / overcast day",
  "Medium grain — ISO 800 / indoor available light",
  "Heavy grain — ISO 1600 / low light",
  "Very heavy grain — ISO 3200+ / near dark",
  "8mm / Super 8 film — extreme chunky grain",
  "16mm film — classic indie texture",
  "35mm Kodak Portra — warm, fine-grained analog",
  "35mm Fuji Provia — neutral, saturated analog",
  "35mm Kodak Tri-X — high contrast black & white grain",
  "Grainy VHS / analog video noise",
  "Digital high-ISO chroma noise — colored speckle",
  "Halftone dot pattern — printed / comic feel",
  "Daguerreotype / wet plate — extreme texture",
];

// Quality tags organized by category for display
const qualityTagGroups = [
  {
    label: "Resolution",
    tags: ["4K resolution", "8K resolution", "16K resolution", "ultra-high resolution", "RAW photo quality"],
  },
  {
    label: "Sharpness",
    tags: ["sharp focus", "tack sharp", "critically sharp", "razor-sharp detail", "in focus"],
  },
  {
    label: "Quality",
    tags: ["masterpiece", "best quality", "highest quality", "professional", "studio quality", "exhibition quality", "award-winning", "museum quality", "editorial quality"],
  },
  {
    label: "Technical Rendering",
    tags: ["HDR", "perfect exposure", "volumetric lighting", "subsurface scattering", "ray tracing", "octane render", "Unreal Engine 5", "V-Ray render", "global illumination", "physically based rendering"],
  },
  {
    label: "Community & Platform",
    tags: ["trending on ArtStation", "trending on CGSociety", "featured on 500px", "Behance featured", "DeviantArt popular", "Pinterest top"],
  },
  {
    label: "Detail",
    tags: ["highly detailed", "intricate details", "ultra-detailed", "fine details", "detailed skin texture", "detailed fabric texture", "detailed background", "rich textures", "photorealistic details"],
  },
  {
    label: "Photography",
    tags: ["DSLR photo", "medium format photography", "large format photography", "long exposure", "bokeh", "depth of field", "natural light photography", "golden ratio composition"],
  },
];

// Flat list for state/prompt — all tags from all groups
const allQualityTags = qualityTagGroups.flatMap((g) => g.tags);

const negativePresetsList = [
  "ugly", "blurry", "low quality", "deformed", "extra limbs", "bad anatomy",
  "watermark", "text", "signature", "jpeg artifacts", "noise", "overexposed",
  "underexposed", "out of frame", "cropped badly", "duplicate", "mutation",
  "disfigured", "poorly drawn hands", "poorly drawn face", "cloned face",
  "gross proportions", "long neck", "username", "artist name", "censored",
  "flat shading", "cartoon", "3D model", "CGI", "render artifact",
];

const defaultQualityTags = ["masterpiece", "best quality", "highly detailed", "8K resolution", "sharp focus", "professional", "award-winning", "trending on ArtStation"];

const photorealismTagGroups = [
  {
    label: "Camera & Sensor",
    description: "Naming a real camera body grounds the image in photography rather than illustration.",
    tags: [
      "shot on Canon EOS R5",
      "shot on Sony A7R IV",
      "shot on Nikon Z9",
      "shot on Hasselblad X2D — medium format",
      "shot on Leica M11",
      "shot on Fujifilm GFX 100S — medium format",
      "shot on Phase One IQ4 — large format",
      "DSLR photograph",
      "mirrorless camera photograph",
    ],
  },
  {
    label: "Human Authenticity",
    description: "Explicitly instructs the model to render real human characteristics rather than idealized or illustrated features.",
    tags: [
      "real person",
      "real human",
      "lifelike",
      "natural facial features",
      "authentic expression",
      "natural skin imperfections",
      "visible pores",
      "realistic skin texture",
      "subsurface scattering — light through skin",
      "realistic eyes with catch lights",
      "natural hair texture",
      "candid moment — not posed",
      "real body proportions",
    ],
  },
  {
    label: "Photography Technique",
    description: "Reinforces that this is a photograph taken in the real world, not a rendered or generated image.",
    tags: [
      "candid photography",
      "documentary photography",
      "editorial photography",
      "environmental portrait",
      "available light photography",
      "natural lighting — no studio flash",
      "golden hour photography",
      "street photography",
      "RAW photograph — unedited",
      "Kodak Portra 400 film stock",
      "Fuji Superia 400 film stock",
      "photojournalism style",
    ],
  },
  {
    label: "Realism Reinforcers",
    description: "Direct instructions telling the model what this image is NOT — fights the tendency to produce painted or illustrated results.",
    tags: [
      "not a painting",
      "not an illustration",
      "not digital art",
      "not CGI",
      "not a render",
      "not animated",
      "not drawn",
      "no artistic filter",
      "no stylization",
      "hyperrealistic",
      "ultra-realistic",
      "indistinguishable from a real photograph",
    ],
  },
];

const antiArtNegativeTags = [
  "painting", "illustration", "drawing", "sketch", "artwork",
  "cartoon", "anime", "digital art", "render", "3D", "CGI",
  "concept art", "artistic", "stylized", "unrealistic", "fake",
  "artificial", "animated", "illustrated", "painted", "airbrushed",
];

export function ImagePromptBuilder() {
  const [state, setState] = useState<any>({
    qualityTags: defaultQualityTags,
    negativeTags: [],
  });
  const photorealismSectionTagGroups = [
    { key: "photorealismTags", tags: photorealismTagGroups.flatMap((group) => group.tags) },
    { key: "antiArtNegatives", tags: antiArtNegativeTags },
  ];

  const generatePrompt = () => {
    const parts: string[] = [];
    if (state.subjectDescription) parts.push(state.subjectDescription);
    if (state.scene) parts.push(state.scene);
    if (state.season) parts.push(state.season);
    if (state.timeOfDay) parts.push(state.timeOfDay);
    if (state.aspectRatio) parts.push(`aspect ratio ${state.aspectRatio.split(" — ")[0]}`);
    if (state.primaryStyle) parts.push(state.primaryStyle);
    if (state.artistReference) parts.push(state.artistReference);
    if (state.movement) parts.push(state.movement);
    if (state.shotType) parts.push(state.shotType);
    if (state.cameraLens) parts.push(state.cameraLens);
    if (state.depthOfField) parts.push(state.depthOfField);
    if (state.lensFlare && state.lensFlare !== "None") parts.push(state.lensFlare);
    if (state.grainStyle && state.grainStyle !== "None — clean digital") parts.push(state.grainStyle);
    if (state.lightingStyle) parts.push(state.lightingStyle);
    if (state.mood) parts.push(state.mood);
    if (state.colorPalette) parts.push(state.colorPalette);
    if (state.detailLevel) parts.push(state.detailLevel);
    if (state.photorealismTags?.length > 0) parts.push(state.photorealismTags.join(", "));
    if (state.qualityTags?.length > 0) parts.push(state.qualityTags.join(", "));

    let prompt = parts.filter(Boolean).join(", ");

    const negatives: string[] = [];
    if (state.negativeTags?.length > 0) negatives.push(state.negativeTags.join(", "));
    if (state.antiArtNegatives?.length > 0) negatives.push(state.antiArtNegatives.join(", "));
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

  const selectAllGroup = (key: string, tags: string[]) => {
    setState((s: any) => {
      const arr: string[] = s[key] || [];
      const allSelected = tags.every((t) => arr.includes(t));
      if (allSelected) return { ...s, [key]: arr.filter((t) => !tags.includes(t)) };
      const merged = [...arr, ...tags.filter((t) => !arr.includes(t))];
      return { ...s, [key]: merged };
    });
  };

  const areAllTagSetsSelected = (groups: { key: string; tags: string[] }[]) =>
    groups.every(({ key, tags }) => tags.every((tag) => state[key]?.includes(tag)));

  const toggleTagSets = (groups: { key: string; tags: string[] }[]) => {
    const selected = !areAllTagSetsSelected(groups);
    setState((s: any) => {
      const updates = Object.fromEntries(groups.map(({ key, tags }) => {
        const current: string[] = s[key] || [];
        return [
          key,
          selected
            ? [...current, ...tags.filter((tag) => !current.includes(tag))]
            : current.filter((tag) => !tags.includes(tag)),
        ];
      }));
      return { ...s, ...updates };
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full max-w-[1600px] mx-auto p-4 lg:p-8">
      <div className="lg:col-span-7 flex flex-col gap-6">

        <div className="flex gap-4 overflow-x-auto pb-4 snap-x">
          {imageTemplates.map((t) => (
            <Card
              key={t.id}
              className="p-4 cursor-pointer hover:border-primary shrink-0 transition-colors bg-card"
              onClick={() => setState({ ...t.config, qualityTags: defaultQualityTags, negativeTags: [] })}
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

            {/* Subject & Scene */}
            <section className="space-y-4 bg-card p-6 rounded-xl border border-border">
              <h3 className="text-lg font-semibold border-b border-border pb-2">Subject & Scene</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Subject Type</Label>
                    <Select value={state.subjectType || ""} onValueChange={(v) => update("subjectType", v)}>
                      <SelectTrigger data-testid="select-subject-type"><SelectValue placeholder="Select..." /></SelectTrigger>
                      <SelectContent className="max-h-80">
                        {subjectTypeGroups.map((group) => (
                          <div key={group.label}>
                            <SelectItem
                              value={`__group_${group.label}`}
                              disabled
                              className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2 py-1 mt-1"
                            >
                              {group.label}
                            </SelectItem>
                            {group.items.map((item) => (
                              <SelectItem key={item} value={item}>{item}</SelectItem>
                            ))}
                          </div>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Time of Day</Label>
                    <Select value={state.timeOfDay || ""} onValueChange={(v) => update("timeOfDay", v)}>
                      <SelectTrigger><SelectValue placeholder="Select..." /></SelectTrigger>
                      <SelectContent>
                        {timesOfDay.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Season</Label>
                    <Select value={state.season || ""} onValueChange={(v) => update("season", v)}>
                      <SelectTrigger><SelectValue placeholder="Select..." /></SelectTrigger>
                      <SelectContent>
                        {seasons.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Aspect Ratio</Label>
                    <Select value={state.aspectRatio || ""} onValueChange={(v) => update("aspectRatio", v)}>
                      <SelectTrigger data-testid="select-aspect-ratio"><SelectValue placeholder="Select..." /></SelectTrigger>
                      <SelectContent className="max-h-80">
                        {aspectRatios.map((group) => (
                          <div key={group.label}>
                            <SelectItem
                              value={`__group_${group.label}`}
                              disabled
                              className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2 py-1 mt-1"
                            >
                              {group.label}
                            </SelectItem>
                            {group.items.map((item) => (
                              <SelectItem key={item} value={item}>{item}</SelectItem>
                            ))}
                          </div>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Subject Description</Label>
                  <Input
                    data-testid="input-subject-description"
                    placeholder="e.g., a lone astronaut, a white wolf, a baroque cathedral..."
                    value={state.subjectDescription || ""}
                    onChange={(e) => update("subjectDescription", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Scene / Environment</Label>
                  <Input
                    data-testid="input-scene"
                    placeholder="e.g., in a misty forest, on a neon-lit street, floating in deep space..."
                    value={state.scene || ""}
                    onChange={(e) => update("scene", e.target.value)}
                  />
                </div>
              </div>
            </section>

            {/* Art Style */}
            <section className="space-y-4 bg-card p-6 rounded-xl border border-border">
              <h3 className="text-lg font-semibold border-b border-border pb-2">Art Style</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Primary Style</Label>
                  <Select value={state.primaryStyle || ""} onValueChange={(v) => update("primaryStyle", v)}>
                    <SelectTrigger><SelectValue placeholder="Select..." /></SelectTrigger>
                    <SelectContent className="max-h-72">
                      {primaryStyles.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Movement / Era</Label>
                  <Select value={state.movement || ""} onValueChange={(v) => update("movement", v)}>
                    <SelectTrigger><SelectValue placeholder="Select..." /></SelectTrigger>
                    <SelectContent className="max-h-72">
                      {movements.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>Artist Reference</Label>
                  <Input
                    placeholder="e.g., in the style of Monet, Greg Rutkowski, Studio Ghibli..."
                    value={state.artistReference || ""}
                    onChange={(e) => update("artistReference", e.target.value)}
                  />
                </div>
              </div>
            </section>

            {/* Photorealism Enhancers */}
            {(state.primaryStyle === "Photorealistic" || state.primaryStyle === "Cinematic photography") && (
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
                      These tags fight the AI's tendency to produce painted or illustrated results. Pick from each group to push the output toward a genuine photograph with real-looking people.
                    </p>
                  </div>
                </div>

                <div className="space-y-5">
                  {photorealismTagGroups.map((group) => {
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
                                id={`pr-${tag}`}
                                checked={state.photorealismTags?.includes(tag) || false}
                                onCheckedChange={() => toggleArrayItem("photorealismTags", tag)}
                              />
                              <label htmlFor={`pr-${tag}`} className="text-sm cursor-pointer whitespace-nowrap">{tag}</label>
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
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Anti-Art Negatives</p>
                      <p className="text-xs text-muted-foreground mt-0.5">Add these to the negative prompt to explicitly block painting/illustration styles</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => selectAllGroup("antiArtNegatives", antiArtNegativeTags)}
                      className="text-xs text-primary hover:underline shrink-0"
                    >
                      {antiArtNegativeTags.every((t) => state.antiArtNegatives?.includes(t)) ? "Deselect all" : "Select all"}
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {antiArtNegativeTags.map((tag) => (
                      <div key={tag} className="flex items-center gap-1.5">
                        <Checkbox
                          id={`aan-${tag}`}
                          checked={state.antiArtNegatives?.includes(tag) || false}
                          onCheckedChange={() => toggleArrayItem("antiArtNegatives", tag)}
                        />
                        <label htmlFor={`aan-${tag}`} className="text-sm cursor-pointer whitespace-nowrap text-destructive/80">{tag}</label>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* Composition & Camera */}
            <section className="space-y-4 bg-card p-6 rounded-xl border border-border">
              <h3 className="text-lg font-semibold border-b border-border pb-2">Composition & Camera</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Shot Type / Composition</Label>
                  <Select value={state.shotType || ""} onValueChange={(v) => update("shotType", v)}>
                    <SelectTrigger><SelectValue placeholder="Select..." /></SelectTrigger>
                    <SelectContent>
                      {shotTypes.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Camera Lens</Label>
                  <Select value={state.cameraLens || ""} onValueChange={(v) => update("cameraLens", v)}>
                    <SelectTrigger data-testid="select-camera-lens"><SelectValue placeholder="Select..." /></SelectTrigger>
                    <SelectContent className="max-h-80">
                      <SelectItem value="__group_ultrawide" disabled className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2 py-1">Ultra Wide</SelectItem>
                      {cameraLenses.slice(0, 7).map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                      <SelectItem value="__group_standard" disabled className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2 py-1 mt-1">Standard</SelectItem>
                      {cameraLenses.slice(7, 12).map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                      <SelectItem value="__group_portrait" disabled className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2 py-1 mt-1">Portrait & Mid-Tele</SelectItem>
                      {cameraLenses.slice(12, 17).map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                      <SelectItem value="__group_tele" disabled className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2 py-1 mt-1">Telephoto</SelectItem>
                      {cameraLenses.slice(17, 22).map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                      <SelectItem value="__group_specialty" disabled className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2 py-1 mt-1">Specialty</SelectItem>
                      {cameraLenses.slice(22, 26).map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                      <SelectItem value="__group_anamorphic" disabled className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2 py-1 mt-1">Anamorphic</SelectItem>
                      {cameraLenses.slice(26, 30).map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                      <SelectItem value="__group_vintage" disabled className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2 py-1 mt-1">Vintage & Character</SelectItem>
                      {cameraLenses.slice(30).map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                  {state.cameraLens?.includes("Anamorphic") && (
                    <p className="text-xs text-muted-foreground mt-1">Anamorphic lenses produce oval bokeh and characteristic horizontal streak flares.</p>
                  )}
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>Depth of Field</Label>
                  <Select value={state.depthOfField || ""} onValueChange={(v) => update("depthOfField", v)}>
                    <SelectTrigger><SelectValue placeholder="Select..." /></SelectTrigger>
                    <SelectContent>
                      {depthsOfField.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </section>

            {/* Lens Flare & Grain */}
            <section className="space-y-4 bg-card p-6 rounded-xl border border-border">
              <h3 className="text-lg font-semibold border-b border-border pb-2">Lens Flare & Grain</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Lens Flare Style</Label>
                  <Select value={state.lensFlare || ""} onValueChange={(v) => update("lensFlare", v)}>
                    <SelectTrigger data-testid="select-lens-flare"><SelectValue placeholder="None" /></SelectTrigger>
                    <SelectContent>
                      {lensFlareStyles.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                  {state.lensFlare?.toLowerCase().includes("anamorphic") && (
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

            {/* Lighting & Mood */}
            <section className="space-y-4 bg-card p-6 rounded-xl border border-border">
              <h3 className="text-lg font-semibold border-b border-border pb-2">Lighting & Mood</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Lighting Style</Label>
                  <Select value={state.lightingStyle || ""} onValueChange={(v) => update("lightingStyle", v)}>
                    <SelectTrigger><SelectValue placeholder="Select..." /></SelectTrigger>
                    <SelectContent className="max-h-72">
                      {lightingStyles.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Mood / Atmosphere</Label>
                  <Select value={state.mood || ""} onValueChange={(v) => update("mood", v)}>
                    <SelectTrigger><SelectValue placeholder="Select..." /></SelectTrigger>
                    <SelectContent className="max-h-72">
                      {moods.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </section>

            {/* Color & Detail */}
            <section className="space-y-4 bg-card p-6 rounded-xl border border-border">
              <h3 className="text-lg font-semibold border-b border-border pb-2">Color & Detail</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Color Palette</Label>
                  <Select value={state.colorPalette || ""} onValueChange={(v) => update("colorPalette", v)}>
                    <SelectTrigger><SelectValue placeholder="Select..." /></SelectTrigger>
                    <SelectContent className="max-h-72">
                      {colorPalettes.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Detail Level</Label>
                  <Select value={state.detailLevel || ""} onValueChange={(v) => update("detailLevel", v)}>
                    <SelectTrigger><SelectValue placeholder="Select..." /></SelectTrigger>
                    <SelectContent>
                      {detailLevels.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </section>

            {/* Quality Tags */}
            <section className="space-y-5 bg-card p-6 rounded-xl border border-border">
              <div className="flex items-center justify-between gap-3 border-b border-border pb-2">
                <h3 className="text-lg font-semibold">Quality Tags</h3>
                <SelectAllButton
                  allSelected={allQualityTags.every((tag) => state.qualityTags?.includes(tag))}
                  groupLabel="quality tags"
                  onClick={() => selectAllGroup("qualityTags", allQualityTags)}
                />
              </div>
              <p className="text-sm text-muted-foreground -mt-2">
                Select tags to append to your prompt. Each group can be selected individually or all at once.
              </p>
              <div className="space-y-5">
                {qualityTagGroups.map((group) => {
                  const allSelected = group.tags.every((t) => state.qualityTags?.includes(t));
                  return (
                    <div key={group.label} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{group.label}</span>
                        <button
                          type="button"
                          onClick={() => selectAllGroup("qualityTags", group.tags)}
                          className="text-xs text-primary hover:underline"
                        >
                          {allSelected ? "Deselect all" : "Select all"}
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {group.tags.map((tag) => (
                          <div key={tag} className="flex items-center gap-1.5">
                            <Checkbox
                              id={`q-${tag}`}
                              checked={state.qualityTags?.includes(tag)}
                              onCheckedChange={() => toggleArrayItem("qualityTags", tag)}
                            />
                            <label htmlFor={`q-${tag}`} className="text-sm cursor-pointer whitespace-nowrap">{tag}</label>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Negative Prompt */}
            <section className="space-y-4 bg-card p-6 rounded-xl border border-border">
              <h3 className="text-lg font-semibold border-b border-border pb-2">Negative Prompt</h3>
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {negativePresetsList.map((tag) => (
                    <div key={tag} className="flex items-center gap-1.5">
                      <Checkbox
                        id={`n-${tag}`}
                        checked={state.negativeTags?.includes(tag)}
                        onCheckedChange={() => toggleArrayItem("negativeTags", tag)}
                      />
                      <label htmlFor={`n-${tag}`} className="text-sm cursor-pointer whitespace-nowrap">{tag}</label>
                    </div>
                  ))}
                </div>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => selectAllGroup("negativeTags", negativePresetsList)}
                    className="text-xs text-primary hover:underline"
                  >
                    {negativePresetsList.every((t) => state.negativeTags?.includes(t)) ? "Deselect all" : "Select all"}
                  </button>
                </div>
                <div className="space-y-2">
                  <Label>Custom Negatives</Label>
                  <Input
                    placeholder="Additional things to exclude..."
                    value={state.customNegatives || ""}
                    onChange={(e) => update("customNegatives", e.target.value)}
                  />
                </div>
              </div>
            </section>

          </div>
        </ScrollArea>
      </div>

      <div className="lg:col-span-5">
        <PromptPreview
          prompt={generatePrompt()}
          onReset={() => setState({ qualityTags: defaultQualityTags, negativeTags: [] })}
        />
      </div>
    </div>
  );
}
