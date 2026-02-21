export interface ServiceData {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  details: string[];
  benefits: string[];
  usageAreas?: string[];
  icon: string;
}

export const services: ServiceData[] = [
  {
    slug: "epoxy-flooring",
    title: "Self-Levelling (SL) Epoxy Flooring",
    shortTitle: "Epoxy Flooring",
    tagline: "Seamless, Durable & Chemical Resistant",
    description:
      "Self-levelling (SL) epoxy flooring is a category of flooring that has self-smoothing properties once poured onto the substrate. Generally, self-levelling systems are applied between 1 to 3mm and applied in liquid form for fast installation, resulting in a smooth, seamless finish. The resin-rich formulations of epoxy SL provide a very strong durable finish for heavy-duty demanding environments.",
    details: [
      "Epoxy flooring is a type of synthetic resin floor system that is laid on top of concrete substrates as a form of protection and decoration. The systems can comprise of several layers of thermosetting resin that are coated, troweled or poured, and generally applied onto a concrete substrate.",
      "Once the resin layers completely cure, the floor system forms a strong and permanent bond, acting as an impervious and decorative barrier to protect the substrate.",
    ],
    benefits: [
      "Seamless, easy-to-clean floor surface",
      "Wide range of customisable colour options",
      "Variety of gloss levels (glossy, satin, matte)",
      "Addition of coloured microchips and metallic pigment additives",
      "Protected from chemicals, dirt, liquids and other contaminants",
      "Easy to clean — requires only scrubber or standard mopping",
      "Low maintenance compared to other flooring options",
      "Non-slip profile for safety in commercial or industrial spaces",
    ],
    usageAreas: [
      "Aerospace",
      "Airports",
      "Automotive",
      "Car Parks",
      "Chemical Processing",
      "Education",
      "Electronics",
      "Food & Beverage",
      "General Construction",
      "Healthcare",
      "Leisure & Hotels",
      "Manufacturing & Warehousing",
      "Offices",
      "Retail",
      "Stadia",
      "Transport & Railways",
      "Pharmaceutical",
    ],
    icon: "Layers",
  },
  {
    slug: "polished-concrete",
    title: "Polished Concrete Flooring Solutions",
    shortTitle: "Polished Concrete",
    tagline: "Mirror-Like Finish, Maximum Durability",
    description:
      "Polished concrete flooring transforms ordinary concrete into a stunning, mirror-like surface. It is dust-proof, eco-friendly, and extremely low maintenance. UNiBUILD Bangladesh provides premium polished concrete solutions for industrial, commercial, and residential spaces.",
    details: [
      "Our polished concrete systems use diamond grinding and polishing techniques to achieve a high-gloss finish that enhances the natural beauty of concrete.",
      "The process strengthens the concrete surface, making it resistant to heavy foot traffic, forklift operations, and chemical spills.",
    ],
    benefits: [
      "Mirror-like glossy finish",
      "Extremely durable and long-lasting",
      "Dust-proof and hypoallergenic",
      "Low maintenance requirements",
      "Eco-friendly with no VOC emissions",
      "Cost-effective long-term solution",
    ],
    icon: "Gem",
  },
  {
    slug: "waterproofing",
    title: "Rooftop Waterproofing Solutions",
    shortTitle: "Waterproofing",
    tagline: "Complete Protection Against Water Damage",
    description:
      "Rooftop waterproofing is very important because terraces are subject to the extreme environment and heavy weather conditions, which might affect the internal dry area of the house. During harsh rainstorms, water can accumulate on your roof and seep through roof cracks, damaging your commercial building.",
    details: [
      "As a result, mold and mildew could grow on your walls, and the wooden components of your building can rot. You can prevent moisture damage to your commercial space by waterproofing your rooftop.",
      "Whether your roof is flat or sloped, we can help you have a high-quality, safe roof waterproofing service. Maintain and repair your rooftop to prevent leaks from coming into your commercial space and damaging your property.",
      "You can apply a sheet of bituminous material or polyurethane liquid waterproofing. Consider the advantages of each to determine which is best for your rooftop.",
    ],
    benefits: [
      "Improves Structure Durability",
      "Reduces Cost of Repairs",
      "Offers Energy Efficiency",
      "Prevents the Onset of Health Concerns",
      "Improves the Life of Interior Work and Furniture",
      "Enhanced Durability",
      "Superior Bonding Strength",
      "Quick Drying Time",
    ],
    icon: "Droplets",
  },
  {
    slug: "floor-hardener",
    title: "Concrete Floor Hardener",
    shortTitle: "Floor Hardener",
    tagline: "Maximum Abrasion Resistance for Heavy-Duty Areas",
    description:
      "UNiBUILD is a high-quality, durable cementitious-based, non-metallic, non-oxidising concrete floor hardener free from organic impurities. This hard-wearing dry shake powder is a well-manufactured, graded composition of selected cement, additives, graded aggregates & polymers to ensure ease of placing and finishing.",
    details: [
      "This is best suited for residential, commercial and industrial floors to deliver a monolithic and high abrasion-resistant floor. The finished surface with floor hardener provides better impact resistance and also protects the surface from gas, oil and chemical attack owing to its non-skid and anti-slip properties.",
      "Floor Hardener is spread on the concrete surface to improve its resistance to abrasion and inhibit dust formation. Floor hardener is suitable for all floor exposed to severe mechanical wear — Warehouses, Garages, Ramp houses, Quays, Car-parks, Service stations, Traffic lanes, Toll areas, Engineering workshops.",
    ],
    benefits: [
      "High abrasion resistance",
      "Non-metallic and non-oxidising",
      "Anti-slip and non-skid surface",
      "Dust-proof finish",
      "Chemical and oil resistant",
      "Monolithic bond with base concrete",
    ],
    usageAreas: [
      "Hospitals",
      "Pharmaceuticals",
      "Beverages & Food Processing",
      "Engineering",
      "Chemicals",
      "Hotel, Kitchen & Cafeteria",
      "Garments, Textile, Spinning, Knitting & Dyeing",
      "Warehouses, Stores, Salt & Acid Areas",
    ],
    icon: "Factory",
  },
  {
    slug: "etp-coating",
    title: "Effluent Treatment Plant (ETP) Protective Coating",
    shortTitle: "ETP Coating",
    tagline: "Chemical Resistant Protection for Treatment Plants",
    description:
      "ETP (Effluent Treatment Plant) Protective Coating is a chemical barrier of concrete from the high voltage chemical reaction. Simply 300-micron thickness protective coating protects the surface from erosion. It is simple to apply by roller, brush and spray.",
    details: [
      "A Solvent-free, Highly Chemical Resistant Non-Carcinogenic Protective Coating designed specifically for effluent treatment plants and chemical processing environments.",
    ],
    benefits: [
      "Protects ETP structure from deterioration",
      "Capable to tolerate maximum 400 degree Fahrenheit",
      "Durable, long lasting and trusted product",
      "Specially designed for chemical treatment tanks",
      "Green certified and low volatile organic compound (VOC) products",
      "Certified by Accord Board",
      "Economical and low maintenance cost",
      "Unique and beautiful looking environment",
    ],
    icon: "FlaskConical",
  },
  {
    slug: "car-parking",
    title: "Car Parking Flooring Solutions",
    shortTitle: "Car Parking",
    tagline: "Durable, Anti-Skid Parking Solutions",
    description:
      "Car Parking otherwise called external car park is one of the most challenging surfacing jobs in a building. It must provide a highly durable, abrasion resistant, hard-elastic, anti-skid and esthetic surface, capable of withstanding long term vehicular traffic.",
    details: [
      "UNiBUILD Bangladesh is the technologically advanced, premium liquid polyurethane Floor Coating system that offers easy application, high durability, quick curing times and most importantly guaranteed long lasting results.",
    ],
    benefits: [
      "Highly durable surface",
      "Anti-skid and abrasion resistant",
      "Hard-elastic properties",
      "Withstands long-term vehicular traffic",
      "Quick curing times",
      "Easy application",
      "Esthetic appearance",
      "Low maintenance",
    ],
    icon: "CarFront",
  },
  {
    slug: "fair-face-plaster",
    title: "Fair Face Plaster Solutions",
    shortTitle: "Fair Face Plaster",
    tagline: "Strong, Beautiful & Long-Lasting Walls",
    description:
      "UNiBUILD fair face plaster is the best material for plastering — helps to keep your walls strong, beautiful and protected for a long time. Fair Face plaster provides multiple benefits to walls and ceilings.",
    details: [
      "Both external and internal plastering is essential to lend the required strength and support. Plaster serves as a protective cover on stones and bricks and extends durability to ceilings as well as walls.",
      "Plastered walls are also protected against climate damage including rain, heat, and humidity. It is also easier to repair plastered walls in case if they get damaged in any way!",
      "Plastering also helps the levelling of the surfaces, and such walls are also finish-friendly as different finishes can be applied to it to enhance its look and appeal. Your home could also be less polluted as plastered walls tend to attract and create less dust.",
    ],
    benefits: [
      "Keeps walls strong and protected",
      "Climate damage resistance",
      "Easy to repair",
      "Smooth and level surfaces",
      "Finish-friendly for decorative options",
      "Reduces dust accumulation",
    ],
    icon: "Paintbrush",
  },
  {
    slug: "fair-face-skim-coat",
    title: "Fair Face Skim Coating",
    shortTitle: "Fair Face Skim Coat",
    tagline: "Decorative Concrete Finish Excellence",
    description:
      "Fair Face skim coat Wall decor plasters — Cement texture render concrete polished vintage grey wall finish. UNiBUILD wall decor plasters Concrete Effect is an interior/exterior water based paint that creates the textural effect of polished concrete.",
    details: [
      "Apply Concrete effect with a roller and finish off with a steel trowel to achieve the concrete appearance.",
      "Fair face skim coating is a kind of special surface. It has the advantage of being able to maintain a certain sense of beauty without any modification after natural shaping, and also has a special texture of the concrete raw material, so it belongs to a kind of decorative concrete.",
    ],
    benefits: [
      "Creates polished concrete appearance",
      "Interior and exterior application",
      "Water-based and eco-friendly",
      "Decorative vintage grey finish",
      "Natural beauty without modification",
      "Special concrete texture",
    ],
    icon: "PaintBucket",
  },
  {
    slug: "pu-flooring",
    title: "Polyurethane (PU) Industrial Flooring",
    shortTitle: "PU Flooring",
    tagline: "Premium Industrial Grade Flooring",
    description:
      "Polyurethane (PU) flooring is a premium industrial-grade flooring solution ideal for environments requiring high chemical resistance, thermal shock tolerance, and hygienic surfaces. UNiBUILD Bangladesh delivers world-class PU flooring systems.",
    details: [
      "PU floors are perfect for food and beverage facilities, pharmaceutical plants, and cold storage areas where temperature fluctuations are common.",
      "Our PU flooring systems provide seamless, antimicrobial surfaces that meet the strictest hygiene standards.",
    ],
    benefits: [
      "Excellent thermal shock resistance",
      "Chemical and stain resistant",
      "Antimicrobial properties",
      "Seamless hygienic surface",
      "UV stable",
      "Slip-resistant options available",
    ],
    icon: "Layers",
  },
  {
    slug: "anchor-grout",
    title: "Anchor Grout Solutions",
    shortTitle: "Anchor Grout",
    tagline: "Superior Strength, Durability & Flexibility",
    description:
      "Epoxy grout is hailed as the mother of all grouts thanks to its superior strength, durability, and flexibility. This type of grout is made by mixing epoxy, hardeners, and resins to form a long-lasting, stain-proof grout.",
    details: [
      "Grouting improves the structure of the site. Grouting proves useful in slab jacking i.e. lifting of deformed structure, bearing the load on the structure, etc.",
      "Grouting is useful in filling the cracks in the walls, pillars. It helps in controlling groundwater flow, leakage, and harmful waste materials.",
    ],
    benefits: [
      "Superior strength and durability",
      "Stain-proof and long-lasting",
      "Improves structural integrity",
      "Useful for slab jacking",
      "Controls groundwater flow and leakage",
      "Fills cracks in walls and pillars",
    ],
    icon: "Hammer",
  },
  {
    slug: "decorative-concrete",
    title: "Decorative Concrete Floors",
    shortTitle: "Decorative Concrete",
    tagline: "Beautiful & Versatile Flooring",
    description:
      "Decorative concrete floors are fast becoming the go-to floor for homeowners and business owners alike. The versatility of design and color as well as the ability of custom decorative concrete to replicate other high-end flooring options for less money makes decorative concrete flooring the smart choice.",
    details: [
      "For 5 years, we have been helping customers realize the truly endless possibilities to create beautiful concrete floors to perfectly complement their lifestyle and interior spaces with concrete floor designs from traditional to modern.",
      "The attributes of decorative concrete perfectly align with current flooring trends that go beyond just looks to accommodate the growing number of people who use their homes as entertainment centers, office space, and school and need more from their floors.",
    ],
    benefits: [
      "Endless design possibilities",
      "Cost-effective compared to high-end flooring",
      "Traditional to modern designs",
      "Durable and long-lasting",
      "Easy maintenance",
      "Versatile color options",
    ],
    icon: "Palette",
  },
  {
    slug: "shuttering-oil",
    title: "Shuttering Oil / Release Agent",
    shortTitle: "Shuttering Oil",
    tagline: "Effective Release Agent for Formwork",
    description:
      "Shuttering Oil is a highly effective release agent. You can use Rye Oil's shuttering oil to remove concrete shuttering easily. It will always leave the edge of the concrete structure clean and well formed. Suitable for most types of form work including potable water structures.",
    details: [
      "Not affected by rain or after application. Great for decorative works as this product is stain free. You can use this on treated or untreated wood, steel or plastic.",
    ],
    benefits: [
      "Effective rust inhibitor",
      "Sprayable for fast application",
      "Safe to use with white cement",
      "Increases form work life of shutter",
      "Minimizes cleaning of shutters before use",
      "Quick release of form work",
      "Reduces blow holes and surface blemishes",
    ],
    icon: "Pipette",
  },
  {
    slug: "concrete-bonding-agent",
    title: "Concrete Bonding Agent",
    shortTitle: "Bonding Agent",
    tagline: "Superior Concrete-to-Concrete Bonding",
    description:
      "Concrete bonding agents are a material that is applied to the old concrete when new concrete is poured. It is a type of material that is applied to improve the performance of the bonding in the joint. Concrete bonding agents could be natural material or synthetic material.",
    details: [
      "Styrene butadiene (SBR) latex is a co-polymer which is compatible with the cementitious compounds. They are primarily used for bonding fresh concrete to the old concrete and thin layer toppings. Additionally, they can be used as a plaster bond within 45-60 minutes.",
    ],
    benefits: [
      "Waterproofing of roof slabs, sunken slabs, basements, water tanks",
      "Used as a bonding agent for repair and plastering",
      "Making polymer mortar for repairs",
      "Treatment for leaching and saltpeter action",
      "Multipurpose mortar admixture for injection grouts",
    ],
    icon: "Link",
  },
  {
    slug: "admixture",
    title: "Concrete Admixture Solutions",
    shortTitle: "Admixture",
    tagline: "Enhance Your Concrete Properties",
    description:
      "Admixtures are an essential part of modern concrete construction, as they modify the properties of concrete to meet the specific needs of different construction projects. They are components added to concrete to alter and enhance the properties of the concrete.",
    details: [
      "From acceleration or retardation of setting time to increased workability, resistance (from weather and chemical attacks) and strength, admixtures when added to the concrete are proven to be highly advantageous.",
    ],
    benefits: [
      "Modifies concrete properties",
      "Increased workability",
      "Weather and chemical resistance",
      "Enhanced strength",
      "Controlled setting time",
      "Cost-effective construction solution",
    ],
    usageAreas: [
      "Plasticizers",
      "Super Plasticizers",
      "Accelerators",
      "Set Retarders",
    ],
    icon: "FlaskConical",
  },
  {
    slug: "non-shrink-grout",
    title: "Non-Shrink Grout",
    shortTitle: "Non-Shrink Grout",
    tagline: "Reliable Bonding & Filling Properties",
    description:
      "Non-shrink grout is a hydraulic cement grout that, when hardened under stipulated test conditions, does not shrink, so its final volume is greater than or equal to the original installed volume. It is often used as a transfer medium between load-bearing members.",
    details: [
      "Non-shrink cementitious grout is known for its excellent bonding and filling properties.",
      "Non-shrink cementitious grout is known for its ability to improve the overall strength and stability of construction projects. When used to fill voids and gaps in concrete structures, it can help to distribute loads evenly and prevent cracking and other forms of damage.",
    ],
    benefits: [
      "Does not shrink after hardening",
      "Excellent bonding and filling properties",
      "Improves structural strength and stability",
      "Distributes loads evenly",
      "Prevents cracking and damage",
      "Ideal for load-bearing applications",
    ],
    icon: "Wrench",
  },
  {
    slug: "water-leakage",
    title: "Concrete Water Leakage Solutions",
    shortTitle: "Water Leakage",
    tagline: "Stop Water Seepage & Structural Damage",
    description:
      "Water leakage in concrete slabs can be caused by a variety of factors, including poor installation, inadequate waterproofing, and natural wear and tear over time. Poor installation can lead to gaps or cracks in the concrete, which can allow water to seep through.",
    details: [
      "Systems for waterproofing concrete can stop water seepage from causing structural damage. It increases the value of your home while maintaining the building's visual appeal.",
      "Buildings that are waterproof make it considerably simpler to clean up after a significant downpour or flood.",
    ],
    benefits: [
      "Stops water seepage",
      "Prevents structural damage",
      "Increases property value",
      "Maintains building visual appeal",
      "Easy post-rain cleanup",
      "Long-lasting protection",
    ],
    icon: "Droplets",
  },
  {
    slug: "floor-surface-treatment",
    title: "Floor Surface Treatment",
    shortTitle: "Surface Treatment",
    tagline: "Protect & Enhance Concrete Surfaces",
    description:
      "Floor surface treatment uses penetrating sealers — materials that are generally absorbed within the repaired concrete. The depth of penetration varies by the product, the size of the sealer molecule, and the size of the pore structure in the concrete.",
    details: [
      "Surface treatment is an economical and effective method to improve the quality of surface layer and protect the concrete structure compared with other methods, such as decrease water to cement ratio and add admixtures.",
      "Examples of metal finishing options that add to the surface layer include painting, powder coating, anodizing, and plating. Surface finishing options that remove parts from the surface layer include grinding, polishing, and abrasion.",
    ],
    benefits: [
      "Economical and effective protection",
      "Improves surface quality",
      "Hydrophobic properties",
      "Abrasion resistance",
      "Multiple finishing options available",
      "Long-lasting surface protection",
    ],
    icon: "Sparkles",
  },
  {
    slug: "expansion-joint",
    title: "Expansion Joint Treatment",
    shortTitle: "Expansion Joint",
    tagline: "Prevent Concrete Cracking & Damage",
    description:
      "Expansion joints are full-depth gaps between individual poured-concrete slabs and are sometimes called isolation joints. The gaps allow the slabs to move with normal expansion, contraction or settling that occurs due to temperature changes or moisture conditions.",
    details: [
      "Joints allow one concrete element to move independently of other parts of the building or structure. Joints also let concrete shrink as it dries — preventing what's called internal restraint.",
      "Internal restraint is created when one part of a slab shrinks more than another, or shrinks in a different direction.",
    ],
    benefits: [
      "Reduced risk of concrete damage and cracking",
      "Improved durability and lifespan",
      "Better aesthetic appearance of the concrete surface",
      "Allows natural expansion and contraction",
      "Prevents internal restraint issues",
      "Professional joint treatment",
    ],
    icon: "Split",
  },
  {
    slug: "construction-chemicals",
    title: "All Construction Chemical Solutions",
    shortTitle: "Construction Chemicals",
    tagline: "Complete Chemical Solutions for Construction",
    description:
      "UNiBUILD Bangladesh provides all types of construction chemicals — waterproofing, floor hardener, epoxy flooring, and all types of industrial flooring systems like Self-leveling Epoxy Flooring and polyurethane flooring systems, Epoxy PU Flooring, Epoxy Floor Coating, etc.",
    details: [
      "We are the authorized Applicator and Contractor of class construction chemical companies — Elite PIDILITE, CP Crete — more than 500 products serving 40 construction chemical categories.",
      "UNiBUILD Bangladesh is the authorized distributor and applicator of world-leading industrial flooring company & construction chemicals Products in the USA, UK, Malaysia, Germany, Vietnam, and Singapore, Bangladesh.",
    ],
    benefits: [
      "500+ products available",
      "40 construction chemical categories",
      "Authorized distributor of global brands",
      "Professional application services",
      "Quality assured products",
      "Technical support included",
    ],
    icon: "Package",
  },
];

export const featuredServices = services.slice(0, 6);
