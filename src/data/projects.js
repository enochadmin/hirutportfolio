import {
  g2HeroTwilight, g2FrontElevation, g2TerraceLounge, g2ThreeQuarter, g2AerialCorner, mixedUseDusk,
  image1, image2, image3, image4, image5, image6, image7, image8, image9, image10,
  image11, image12, image13, image14, image15, image16, image17, image18, image19, image20,
  image21, image23, image24, image25, image26,
} from "../assets/images";

export const PROJECT_CATEGORIES = [
  "All",
  "Residential",
  "Mixed-Use",
  "Sacred",
  "Interiors",
  "Landscape",
];

const projects = [
  {
    code: "PRJ-01",
    title: "G+2 Modern Residence",
    slug: "g-plus-2-apartment",
    category: "Residential",
    typology: "Contemporary G+2 family residence",
    scale: "G+2",
    status: "Featured Study",
    elevation: "10.8m",
    description:
      "A crisp three-level residence pairing a double-height black-mullioned curtain wall, cantilevered white balcony frames, intersecting LED soffit lights, and a rooftop lounge terrace.",
    narrative:
      "Conceived around natural daylight and evening warmth, the front volume balances a tall glazed stairwell and living bay against deeply recessed cantilevered balconies. Linear LED tracks trace the soffits while horizontal timber slats ground the entry threshold alongside a vertical dark stone spine.",
    materials: ["White architectural stucco", "Black-mullioned curtain wall", "Timber slat cladding", "Split-face stone spine", "Glass rooftop parapet"],
    images: [g2HeroTwilight, g2FrontElevation, g2ThreeQuarter, g2AerialCorner, g2TerraceLounge, image25, image3, image24, image6, image2, image26],
    imageCaptions: [
      "Golden-hour three-quarter perspective with warm reflections across the double-height glazing",
      "Daylight front elevation showing cantilevered balcony frames, LED soffit grids, and bollard courtyard",
      "Elevated street-angle view revealing the vertical living volume and rooftop glass guards",
      "Aerial corner study detailing the stone feature spine, rear stair entry, and penthouse bulkhead",
      "Twilight rooftop terrace lounge featuring a backlit vertical green wall and curved seating",
      "Companion daylight G+2 study with circular stairwell openings and cantilevered pergola",
      "Twilight facade variation contrasting dark slate bands with warm interior lighting",
      "Side-elevation massing study exploring rhythmic corner glazing",
      "Contemporary corner villa with vertical brise-soleil screen and planted balconies",
      "Timber gable variant featuring curved glass guardrails and stone columns",
      "Curved-corner apartment block topped by a waffle timber roof canopy",
    ],
  },
  {
    code: "PRJ-02",
    title: "G+4 Mixed-Use & Hotel",
    slug: "g-plus-4-condominium",
    category: "Mixed-Use",
    typology: "Multi-storey commercial and residential",
    scale: "G+4 / G+5",
    status: "Visualization",
    elevation: "18.4m",
    description:
      "Multi-storey corner buildings uniting double-height commercial podiums, dark slate cantilevered upper residences, recessed balconies, and warm evening illumination.",
    narrative:
      "Designed to hold the urban corner with calm vertical rhythm, the upper stone-clad residential block cantilevers above a bright white retail podium. Deeply recessed loggias soften afternoon glare while corner glazing connects street activity directly to interior life.",
    materials: ["Honed dark slate panels", "White architectural podium", "Double-glazed curtain wall", "Timber louvers"],
    images: [mixedUseDusk, image20, image5, image8],
    imageCaptions: [
      "Dusk corner study pairing dark slate residential massing over a white double-height commercial base",
      "Alternate twilight corner elevation highlighting backlit frames and glazed stairwell atrium",
      "Front elevation study for the boutique hotel massing with planted terrace guards",
      "G+5 urban apartment variant framed in charcoal horizontal cladding",
    ],
  },
  {
    code: "PRJ-03",
    title: "Orthodox Church Design",
    slug: "church-design",
    category: "Sacred",
    typology: "Place of worship",
    scale: "Monumental Hall",
    status: "Concept Study",
    elevation: "16.8m",
    description:
      "Sacred architecture blending domed geometry, sculpted stone bases, colonnaded entry steps, and carved lattice relief across every elevation.",
    narrative:
      "Conceived as a quiet landmark anchored on a stepped stone plinth, the sanctuary pairs traditional domed crowns with crisp contemporary facade planes. Natural light filters through tall arched windows while carved relief patterns articulate the towers.",
    materials: ["Dressed basalt masonry", "Lime-rendered dome ribs", "Gilded finial crosses", "Arched glazing"],
    images: [image1, image21, image19, image23],
    imageCaptions: [
      "Three-quarter perspective showing the raised stone plinth and twin front towers",
      "Symmetrical front elevation anchored by triple arched entry portals",
      "Longitudinal side elevation tracing the sweeping parapet line",
      "Twilight lighting study exploring silhouette and shadowed archways",
    ],
  },
  {
    code: "PRJ-04",
    title: "Nati Bar & Lounge Interior",
    slug: "lounge-interior",
    category: "Interiors",
    typology: "Hospitality interior",
    scale: "Single Floor",
    status: "Interior Render",
    elevation: "3.4m",
    description:
      "A warm hospitality interior structured by slatted timber walls, vertical moss bands, linear ceiling light channels, and a veined stone bar counter.",
    narrative:
      "Long linear LED paths pull guests visually from the entrance directly toward the lit marble bar. Acoustic timber slats alternate with green moss strips to dampen crowd noise while adding tactile warmth under low evening lighting.",
    materials: ["Vertical oak slats", "Preserved moss panels", "Veined marble top", "Recessed LED channels"],
    images: [image10, image9, image13],
    imageCaptions: [
      "Wide symmetrical perspective revealing the geometric ceiling light grid",
      "Focused axial view toward the marble counter and backlit shelving",
      "Alternative concrete ceiling finish study testing cooler ambient reflections",
    ],
  },
  {
    code: "PRJ-05",
    title: "Boutique Retail Gallery",
    slug: "retail-boutique",
    category: "Interiors",
    typology: "Commercial retail and showroom",
    scale: "Ground Arcade",
    status: "Interior Render",
    elevation: "3.6m",
    description:
      "Showroom interiors designed around curved glass display islands, concealed linear lighting, warm shelving walls, and clear browsing circulation.",
    narrative:
      "Rather than lining merchandise exclusively against perimeter walls, a U-shaped illuminated display island anchors the floor plan and loops visitors effortlessly around apparel racks, seating alcoves, and the storefront threshold.",
    materials: ["Curved low-iron glass", "Brushed brass trims", "Large-format porcelain tile", "Integrated shelf lighting"],
    images: [image12, image11, image14, image15],
    imageCaptions: [
      "Eye-level perspective along the glowing footwear island toward reception",
      "Elevated isometric view clarifying circulation around the central display",
      "Top-down spatial plan study illustrating display geometry and clearance",
      "Warm timber boutique storefront opening onto a tiled arcade corridor",
    ],
  },
  {
    code: "PRJ-06",
    title: "Courtyard & Surface Art",
    slug: "landscape-and-murals",
    category: "Landscape",
    typology: "Public realm and hand-painted murals",
    scale: "Site & Interior",
    status: "Built & Concept",
    elevation: "3.2m",
    description:
      "Outdoor plaza landscapes featuring illuminated geometric steel arches and brick planters, alongside custom hand-painted interior wall murals.",
    narrative:
      "Architecture extends beyond structure into the surfaces people gather around. The brick courtyard uses curved steel portals with integrated warm light strips to define intimate seating pockets, while commissioned murals bring human craft directly onto cafe and dining walls.",
    materials: ["Laser-cut steel arches", "Exposed brick planters", "Stone courtyard pavers", "Acrylic wall pigment"],
    images: [image4, image7, image16, image17, image18],
    imageCaptions: [
      "Sunlit landscape courtyard framed by patterned steel arches and palm planters",
      "Geometric diamond frieze painted across a warm interior cafe wall",
      "Studio progress view: Hirut painting a custom burger mural",
      "Studio progress view: botanical coffee mural underway on plaster wall",
      "Completed hand-painted coffee mural above tiled wainscoting",
    ],
  },
];

export const GALLERY_STUDIES = [
  { id: "gs-01", image: g2HeroTwilight, title: "Twilight G+2 Residence", projectSlug: "g-plus-2-apartment", tag: "Hero Study", code: "G-01" },
  { id: "gs-02", image: mixedUseDusk, title: "Slate Corner Mixed-Use", projectSlug: "g-plus-4-condominium", tag: "Dusk Massing", code: "G-02" },
  { id: "gs-03", image: g2TerraceLounge, title: "Rooftop Terrace Lounge", projectSlug: "g-plus-2-apartment", tag: "Outdoor Living", code: "G-03" },
  { id: "gs-04", image: image1, title: "Stepped Sanctuary Plinth", projectSlug: "church-design", tag: "Sacred Massing", code: "G-04" },
  { id: "gs-05", image: image4, title: "Geometric Arch Courtyard", projectSlug: "landscape-and-murals", tag: "Landscape", code: "G-05" },
  { id: "gs-06", image: g2FrontElevation, title: "Double-Height Elevation", projectSlug: "g-plus-2-apartment", tag: "Elevation", code: "G-06" },
  { id: "gs-07", image: image10, title: "Linear Light Lounge", projectSlug: "lounge-interior", tag: "Interior", code: "G-07" },
  { id: "gs-08", image: image14, title: "Island Circulation Plan", projectSlug: "retail-boutique", tag: "Top-Down Plan", code: "G-08" },
  { id: "gs-09", image: g2AerialCorner, title: "Aerial Corner Study", projectSlug: "g-plus-2-apartment", tag: "Axonometric", code: "G-09" },
  { id: "gs-10", image: image19, title: "Longitudinal Elevation", projectSlug: "church-design", tag: "Elevation", code: "G-10" },
  { id: "gs-11", image: image20, title: "Corner Glass Atrium", projectSlug: "g-plus-4-condominium", tag: "Dusk Study", code: "G-11" },
  { id: "gs-12", image: image15, title: "Warm Timber Storefront", projectSlug: "retail-boutique", tag: "Retail", code: "G-12" },
];

export const PROCESS_STAGES = [
  {
    index: "01",
    title: "Brief and site reading",
    summary: "Listening to how clients live or gather, mapping orientation, daylight paths, access, and neighborhood context before drawing a line.",
    deliverable: "Program notes and site diagram",
  },
  {
    index: "02",
    title: "Massing and floor plans",
    summary: "Testing volumetric proportions, circulation loops, thresholds, and natural ventilation across multiple residential and commercial options.",
    deliverable: "Scaled plans and section studies",
  },
  {
    index: "03",
    title: "3D visualization and light",
    summary: "Building detailed 3D models to judge facade depth, material warmth, balcony shading, and twilight atmosphere with clarity.",
    deliverable: "Exterior, interior, and dusk renders",
  },
  {
    index: "04",
    title: "Material and surface craft",
    summary: "Resolving stone, timber, steel, glazing, lighting paths, and custom murals so the finished building feels cohesive at arm's reach.",
    deliverable: "Detail sheets and finish schedule",
  },
];

export const LEGACY_SLUG_MAP = {
  "mosque-market-center": "/portfolio",
};

export default projects;
