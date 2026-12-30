import {
  image1, image2, image3, image4, image5, image6, image7, image8, image9, image10,
  image11, image12, image13, image14, image15, image16, image17, image18, image19, image20,
  image21, image23, image24, image25, image26,
} from "../assets/images";

export const PROJECT_CATEGORIES = [
  "All",
  "Mixed-Use",
  "Sacred",
  "Residential",
  "Interiors",
  "Landscape",
];

const projects = [
  {
    code: "PRJ-01",
    title: "G+4 Mixed-Use & Hotel",
    slug: "g-plus-4-condominium",
    category: "Mixed-Use",
    typology: "Multi-storey commercial and residential",
    scale: "G+4 / G+5",
    status: "Visualization",
    elevation: "18.4m",
    description:
      "Multi-storey corner buildings combining ground-floor retail activity, recessed balconies, double-height glazed stairwells, and warm timber louver screens.",
    narrative:
      "Designed to hold the urban corner with calm vertical rhythm, the primary facade wraps recessed balcony bays inside illuminated white frames. Dark timber louvers soften the afternoon glare while retail glazing opens directly to the street.",
    materials: ["Architectural plaster", "Double-glazed curtain wall", "Timber louvers", "Stone plinth"],
    images: [image20, image5, image8],
    imageCaptions: [
      "Dusk three-quarter view highlighting the glazed corner atrium and retail arcade",
      "Front elevation study for the boutique hotel massing with planted terrace guards",
      "G+5 urban apartment variant framed in charcoal horizontal cladding",
    ],
  },
  {
    code: "PRJ-02",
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
    code: "PRJ-03",
    title: "G+2 Modern Residences",
    slug: "g-plus-2-apartment",
    category: "Residential",
    typology: "Family villas and low-rise apartments",
    scale: "G+2",
    status: "Design Series",
    elevation: "10.6m",
    description:
      "A collection of low-rise residential concepts pairing cantilevered concrete slabs, textured stone spines, timber pergolas, and deep shaded balconies.",
    narrative:
      "Across multiple urban and suburban plots, these residential studies test how massing, outdoor terraces, and circular clerestory openings create privacy without closing a home off from daylight and street trees.",
    materials: ["Split-face stone cladding", "Board-formed concrete", "Hardwood pergola rafters", "Tempered glass rails"],
    images: [image25, image3, image24, image6, image2, image26],
    imageCaptions: [
      "Daylight street view with cantilevered pergola and circular stairwell openings",
      "Dusk residence facade contrasting dark slate bands with warm interior glow",
      "Side-elevation massing study showing rhythmic corner glazing",
      "Contemporary corner villa with vertical brise-soleil screen and planted balconies",
      "Timber gable variant featuring curved glass guardrails and stone columns",
      "Curved-corner apartment block topped by a waffle timber roof canopy",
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
  { id: "gs-01", image: image20, title: "Corner Glass Atrium", projectSlug: "g-plus-4-condominium", tag: "Dusk Study", code: "G-01" },
  { id: "gs-02", image: image1, title: "Stepped Sanctuary Plinth", projectSlug: "church-design", tag: "Sacred Massing", code: "G-02" },
  { id: "gs-03", image: image4, title: "Geometric Arch Courtyard", projectSlug: "landscape-and-murals", tag: "Landscape", code: "G-03" },
  { id: "gs-04", image: image25, title: "Cantilever Pergola House", projectSlug: "g-plus-2-apartment", tag: "Daylight Study", code: "G-04" },
  { id: "gs-05", image: image10, title: "Linear Light Lounge", projectSlug: "lounge-interior", tag: "Interior", code: "G-05" },
  { id: "gs-06", image: image14, title: "Island Circulation Plan", projectSlug: "retail-boutique", tag: "Top-Down Plan", code: "G-06" },
  { id: "gs-07", image: image3, title: "Twilight Villa Frame", projectSlug: "g-plus-2-apartment", tag: "Night Render", code: "G-07" },
  { id: "gs-08", image: image19, title: "Longitudinal Elevation", projectSlug: "church-design", tag: "Elevation", code: "G-08" },
  { id: "gs-09", image: image6, title: "Brise-Soleil Corner", projectSlug: "g-plus-2-apartment", tag: "Facade Detail", code: "G-09" },
  { id: "gs-10", image: image15, title: "Warm Timber Storefront", projectSlug: "retail-boutique", tag: "Retail", code: "G-10" },
  { id: "gs-11", image: image8, title: "G+5 Urban Block", projectSlug: "g-plus-4-condominium", tag: "Residential Tower", code: "G-11" },
  { id: "gs-12", image: image26, title: "Curved Balcony Villa", projectSlug: "g-plus-2-apartment", tag: "Massing", code: "G-12" },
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
