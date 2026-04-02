import { Building2, Layers, HardHat, Ruler, PaintBucket, Home as HomeIcon, type LucideIcon } from 'lucide-react';

export interface Service {
  slug: string;
  title: string;
  desc: string;
  fullDesc: string;
  image: string;
  icon: LucideIcon;
  highlights: string[];
  gallery: string[];
}

export const servicesData: Service[] = [
  {
    slug: 'commercial-construction',
    title: 'Commercial Construction',
    desc: 'We specialize in state-of-the-art office buildings, corporate headquarters, and retail spaces designed for business growth.',
    fullDesc: 'SVS Building Construction delivers cutting-edge commercial infrastructure that meets the demands of modern business. Our approach combines architectural brilliance with functional efficiency, ensuring that every square foot is optimized for productivity and brand identity. From high-rise office complexes to boutique retail outlets, we handle every detail from foundation to finishing.',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=800&q=80',
    icon: Building2,
    highlights: [
      'High-rise Corporate Towers',
      'Modern Retail & Shopping Centers',
      'Industrial Warehouses & Logistics Hubs',
      'Advanced HVAC & Smart Building Integration',
      'Sustainable and Green Building Practices',
    ],
    gallery: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1577587230708-187fdbef4d91?auto=format&fit=crop&w=800&q=80',
    ]
  },
  {
    slug: 'residential-masterpieces',
    title: 'Residential Masterpieces',
    desc: 'From luxury villas to modern apartments, we build homes that reflect your personality while ensuring structural integrity and Vastu compliance.',
    fullDesc: 'Your home is your sanctuary, and we treat it with the respect it deserves. Our residential construction services focus on quality, comfort, and character. We integrate traditional Vastu Shastra with contemporary design to create living spaces that are both harmonious and highly functional. Whether it’s a sprawling villa or a premium apartment complex, SVS ensures excellence in every brick.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    icon: HomeIcon,
    highlights: [
      'Luxury Bespoke Villas',
      'Premium Gated Community Apartments',
      'Vastu Compliant Floor Plans',
      'High-end Finishing & Custom Millwork',
      'Seamless Indoor-Outdoor Living Designs',
    ],
    gallery: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=800&q=80',
    ]
  },
  {
    slug: 'infrastructure-development',
    title: 'Infrastructure Development',
    desc: 'Our expertise extends to heavy civil projects, including bridges, roads, and large-scale industrial frameworks.',
    fullDesc: 'Infrastructure is the backbone of any developing region. SVS leverages heavy machinery and expert engineering to execute large-scale civil projects that stand the test of time. We focus on durability, safety, and efficiency in every project, whether it’s a multi-lane highway, a reinforced bridge, or an industrial drainage system.',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80',
    icon: Layers,
    highlights: [
      'Highways & Urban Road Networks',
      'Structural Bridges & Flyovers',
      'Large-scale Drainage & Sewage Systems',
      'Earthwork & Excavation Services',
      'Industrial Foundation Works',
    ],
    gallery: [
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80',
    ]
  },
  {
    slug: 'renovation-restoration',
    title: 'Renovation & Restoration',
    desc: 'Breathing new life into old structures. We handle everything from heritage building restoration to modern office remodeling.',
    fullDesc: 'Preserve the past while embracing the future. Our restoration and renovation team specializes in revitalizing aging structures. From heritage home conservation to complete structural retrofitting for commercial spaces, we ensure that every renovation enhances the building’s value and functionality without compromising its original charm.',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80',
    icon: HardHat,
    highlights: [
      'Heritage Building Conservation',
      'Structural Repair & Strengthening',
      'Modern Office & Retail Overhauls',
      'Kitchen & Bathroom Remodeling',
      'Façade Restoration & Modernization',
    ],
    gallery: [
      'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80',
    ]
  },
  {
    slug: 'interior-design-execution',
    title: 'Interior Design Execution',
    desc: 'We bridge the gap between architecture and interior design, providing seamless execution of premium interiors and finishes.',
    fullDesc: 'At SVS, we believe that the soul of a building lies in its interiors. Our team works closely with designers to execute stunning, high-precision interiors for residential and commercial spaces. From custom furniture to intricate ceiling work and professional lighting, we bring your interior vision to life with artisan craftsmanship.',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80',
    icon: PaintBucket,
    highlights: [
      'Custom Woodwork & Cabinetry',
      'Designer Ceiling & Lighting Solutions',
      'Premium Flooring & Surface Finishes',
      'Smart Home Automation Connectivity',
      'Acoustic Treatments for Commercial Spaces',
    ],
    gallery: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1555636222-cae831e670b3?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1593696140826-c58b021acf8b?auto=format&fit=crop&w=800&q=80',
    ]
  },
  {
    slug: 'urban-planning-consultancy',
    title: 'Urban Planning & Consultancy',
    desc: 'Strategic planning and feasibility studies to ensure your project stands on a foundation of sound data and visionary design.',
    fullDesc: 'A successful project starts long before the first stone is laid. Our consultancy services provide critical insights through feasibility studies, environmental impact assessments, and urban design strategies. We help landowners and developers navigate zoning laws, structural regulations, and modern planning paradigms to maximize the potential of their projects.',
    image: 'https://images.unsplash.com/photo-1508450859948-4e04fabaa4ea?auto=format&fit=crop&w=800&q=80',
    icon: Ruler,
    highlights: [
      'Project Feasibility & Data Analysis',
      'Comprehensive Urban Masterplanning',
      'Zoning Law & Regulatory Consultancy',
      'BIM (Building Information Modeling)',
      'Structural Integrity Assessments',
    ],
    gallery: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1473625247510-8ceb1760943f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80',
    ]
  },
];
