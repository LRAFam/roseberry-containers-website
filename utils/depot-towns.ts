import { SITE_URL } from './depots'

export type DepotTownFaq = {
  question: string
  answer: string
}

export type DepotTown = {
  slug: string
  name: string
  parentDepotSlug: string
  parentDepotName: string
  heroText: string
  areaDescription: string
  deliveryInfo: string
  extraFaqs?: DepotTownFaq[]
}

type DepotTownDetails = Omit<DepotTown, 'parentDepotSlug' | 'parentDepotName'>

function defineDepotTowns(parentDepotSlug: string, parentDepotName: string, towns: DepotTownDetails[]): DepotTown[] {
  return towns.map(town => ({ ...town, parentDepotSlug, parentDepotName }))
}

export const birminghamTowns: DepotTown[] = [
  {
    slug: 'coventry',
    name: 'Coventry',
    parentDepotSlug: 'birmingham',
    parentDepotName: 'Birmingham',
    heroText: 'Buy shipping containers in Coventry with delivery from our Birmingham depot. 10ft, 20ft and 40ft new and used stock with clear Midlands pricing.',
    areaDescription: 'Coventry sits east of Birmingham on the A45 and M6 corridor, so it is a natural delivery area for our West Midlands depot. We supply shipping containers for sale to homes, farms, yards and construction sites across Coventry and nearby Warwickshire without needing a separate Coventry depot.',
    deliveryInfo: 'Coventry deliveries are planned from Birmingham using the A45 or M6 approach appropriate to the site. Send the postcode, entrance width and a photograph of the intended container position. We confirm stock, the vehicle, unloading arrangements and the delivery date before booking.',
    extraFaqs: [
      {
        question: 'How is a Coventry container delivery quote calculated?',
        answer: 'We quote the container and delivery separately, with VAT shown. Delivery from Birmingham depends on your Coventry postcode, vehicle access and the distance between the unloading vehicle and the container position. Tell us about timed goods-in access or shared yard entrances when you enquire.',
      },
      {
        question: 'Can I buy a 20ft shipping container for delivery to Coventry?',
        answer: 'Yes. 20ft is our most popular size for Coventry customers. Low-grade used units start from £950 + VAT, with new 1-trip options available. Call 07793 251550 for current stock and a delivery quote.',
      },
    ],
  },
  {
    slug: 'wolverhampton',
    name: 'Wolverhampton',
    parentDepotSlug: 'birmingham',
    parentDepotName: 'Birmingham',
    heroText: 'Shipping containers for sale in Wolverhampton, delivered from our Birmingham depot across the Black Country and wider West Midlands.',
    areaDescription: 'Wolverhampton and the Black Country are a short run from our Birmingham depot via the M6 and local A-roads. We supply 10ft, 20ft and 40ft containers for site storage, business yards and conversions to customers in Wolverhampton, Walsall and nearby towns.',
    deliveryInfo: 'Wolverhampton deliveries are typically arranged within 24–48 hours from Birmingham once stock and access are confirmed. Low-loaders can position containers on suitable sites.',
    extraFaqs: [
      {
        question: 'Do you deliver shipping containers to Wolverhampton?',
        answer: 'Yes. Containers are supplied from our Birmingham depot and delivered across Wolverhampton and the Black Country. Call 07793 251550 for a quote to your postcode.',
      },
      {
        question: 'What container sizes can I get in Wolverhampton?',
        answer: 'We supply 10ft, 20ft and 40ft shipping containers in new 1-trip and quality used grades, delivered from Birmingham to your Wolverhampton site.',
      },
    ],
  },
  {
    slug: 'oldbury',
    name: 'Oldbury',
    parentDepotSlug: 'birmingham',
    parentDepotName: 'Birmingham',
    heroText: 'Container sales for Oldbury and the Sandwell area, supplied from our Birmingham Midlands depot with fast local delivery.',
    areaDescription: 'Oldbury sits in the heart of the Black Country, close to our Birmingham depot. That short distance makes container delivery straightforward for industrial yards, builders and storage customers around Sandwell and Oldbury.',
    deliveryInfo: 'Oldbury and nearby Sandwell postcodes are usually reachable within 24–48 hours from Birmingham. We confirm access requirements when you enquire.',
    extraFaqs: [
      {
        question: 'Can I buy a shipping container for an Oldbury site?',
        answer: 'Yes. We sell 10ft, 20ft and 40ft containers from our Birmingham depot and deliver them to Oldbury and surrounding Sandwell locations.',
      },
      {
        question: 'How much does delivery to Oldbury cost?',
        answer: 'UK delivery typically adds £250–£700 + VAT depending on access and whether a crane lift is needed. Oldbury is a short haul from Birmingham, so we can often keep delivery competitive. Ask for a clear quote on 07793 251550.',
      },
    ],
  },
  {
    slug: 'tamworth',
    name: 'Tamworth',
    parentDepotSlug: 'birmingham',
    parentDepotName: 'Birmingham',
    heroText: 'Buy shipping containers in Tamworth with delivery from Birmingham. Ideal for Staffordshire sites needing secure 10ft, 20ft or 40ft storage.',
    areaDescription: 'Tamworth sits north-east of Birmingham on the A5 / M42 corridor. Our Birmingham depot covers Tamworth for container sales so local businesses and homeowners get Midlands stock without a long-distance delivery from further afield.',
    deliveryInfo: 'Tamworth deliveries are commonly completed within 24–48 hours of order confirmation from Birmingham, subject to stock and site access.',
    extraFaqs: [
      {
        question: 'Do you sell shipping containers in Tamworth?',
        answer: 'Yes. Containers ship from our Birmingham depot to Tamworth and nearby Staffordshire addresses. New and used 10ft, 20ft and 40ft units are available.',
      },
      {
        question: 'Is Tamworth covered by your Birmingham depot?',
        answer: 'Yes. Tamworth is inside our West Midlands delivery area from Birmingham. Call 07793 251550 for availability and pricing.',
      },
    ],
  },
  {
    slug: 'solihull',
    name: 'Solihull',
    parentDepotSlug: 'birmingham',
    parentDepotName: 'Birmingham',
    heroText: 'Shipping containers for sale in Solihull, delivered from our Birmingham depot for residential, commercial and site storage.',
    areaDescription: 'Solihull is on Birmingham’s south-eastern edge, so delivery from our West Midlands depot is straightforward via local routes and the M42. We supply containers for garden storage, business yards and temporary site use across Solihull and nearby villages.',
    deliveryInfo: 'Most Solihull postcodes can be served within 24–48 hours from Birmingham. We will check access, parking and lift requirements before confirming the delivery slot.',
    extraFaqs: [
      {
        question: 'Can you deliver a shipping container to a Solihull driveway or yard?',
        answer: 'Often yes, if access is suitable for a low-loader. Tell us about gates, trees and overhead cables when you enquire and we will advise. Stock comes from our Birmingham depot.',
      },
      {
        question: 'What sizes are available for Solihull customers?',
        answer: '10ft, 20ft and 40ft shipping containers in new 1-trip and used grades, delivered from Birmingham.',
      },
    ],
  },
  {
    slug: 'leicester',
    name: 'Leicester',
    parentDepotSlug: 'birmingham',
    parentDepotName: 'Birmingham',
    heroText: 'Shipping containers for sale in Leicester and Leicestershire, supplied from our Birmingham depot across the East Midlands corridor.',
    areaDescription: 'Leicester is a key East Midlands city within practical delivery range of our Birmingham depot via the M69 and M1. We supply 10ft, 20ft and 40ft shipping containers for sale to Leicester businesses, farms and construction sites.',
    deliveryInfo: 'Leicester deliveries typically land within 2–4 working days from Birmingham depending on stock and route. We provide a clear delivery quote before you order.',
    extraFaqs: [
      {
        question: 'Do you deliver shipping containers to Leicester?',
        answer: 'Yes. Stock is based at our Birmingham depot and we deliver throughout Leicester and Leicestershire. Call 07793 251550 for a tailored quote.',
      },
      {
        question: 'How much does a shipping container cost in Leicester?',
        answer: 'Prices depend on size and condition. 20ft low-grade used containers start from £950 + VAT, with new 1-trip options from £1,900 + VAT. Delivery from Birmingham is quoted separately based on your postcode.',
      },
    ],
  },
  {
    slug: 'derby',
    name: 'Derby',
    parentDepotSlug: 'birmingham',
    parentDepotName: 'Birmingham',
    heroText: 'Buy shipping containers in Derby with delivery from Birmingham. Secure 10ft, 20ft and 40ft units for Derbyshire sites and yards.',
    areaDescription: 'Derby sits on the A38 / M1 corridor north-east of Birmingham. Our West Midlands depot supplies container sales into Derby so customers get competitive haul distances compared with coast-based suppliers further away.',
    deliveryInfo: 'Derby and nearby Derbyshire postcodes are usually quoted for delivery within 2–4 working days from Birmingham, subject to stock and access.',
    extraFaqs: [
      {
        question: 'Can I get a shipping container delivered to Derby?',
        answer: 'Yes. We deliver from our Birmingham depot across Derby and surrounding Derbyshire areas. Enquire on 07793 251550 with your postcode and required size.',
      },
      {
        question: 'Do you sell used shipping containers in Derby?',
        answer: 'Yes. Quality used and new 1-trip containers are available, including popular 20ft sizes from £950 + VAT for low-grade used stock, delivered from Birmingham.',
      },
    ],
  },
  {
    slug: 'nottingham',
    name: 'Nottingham',
    parentDepotSlug: 'birmingham',
    parentDepotName: 'Birmingham',
    heroText: 'Shipping containers for sale in Nottingham, delivered from our Birmingham depot across Nottinghamshire and the East Midlands.',
    areaDescription: 'Nottingham is well connected to Birmingham via the M42 and A42 / M1 routes. We supply container sales into Nottingham for commercial storage, construction compounds and private buyers who need a reliable Midlands delivery point.',
    deliveryInfo: 'Nottingham deliveries are typically arranged within 2–4 working days from Birmingham once stock and site access are confirmed.',
    extraFaqs: [
      {
        question: 'Do you cover Nottingham from Birmingham?',
        answer: 'Yes. Our Birmingham depot delivers 10ft, 20ft and 40ft shipping containers for sale throughout Nottingham and nearby Nottinghamshire locations.',
      },
      {
        question: 'How do I get a container quote for Nottingham?',
        answer: 'Call 07793 251550 or send an enquiry online. We respond the same day with container price, delivery to your Nottingham postcode and VAT.',
      },
    ],
  },
]

export const leedsTowns: DepotTown[] = [
  {
    slug: 'sheffield',
    name: 'Sheffield',
    parentDepotSlug: 'leeds',
    parentDepotName: 'Leeds',
    heroText: 'Shipping containers for sale in Sheffield, supplied from our Leeds depot across South Yorkshire. New and used 10ft, 20ft and 40ft units available.',
    areaDescription: 'Sheffield is a major South Yorkshire delivery area for our Leeds depot, connected by the M1 corridor. We supply shipping containers for construction sites, business yards, farms and private storage across Sheffield, Rotherham and nearby South Yorkshire locations.',
    deliveryInfo: 'Most Sheffield and nearby South Yorkshire deliveries can be arranged within 2–4 working days of order confirmation, subject to stock and site access. We quote delivery clearly before you order.',
    extraFaqs: [
      {
        question: 'Do you have a shipping container depot in Sheffield?',
        answer: 'Stock for Sheffield is held at our Leeds depot, not a separate Sheffield yard. We deliver direct to suitable sites across Sheffield and South Yorkshire with a clear quote for your postcode.',
      },
      {
        question: 'Can you deliver a 20ft container to Sheffield?',
        answer: 'Yes. We supply 10ft, 20ft and 40ft containers from Leeds to Sheffield. Tell us about your access, gates and any overhead obstructions so we can recommend the right delivery vehicle.',
      },
    ],
  },
  {
    slug: 'bradford',
    name: 'Bradford',
    parentDepotSlug: 'leeds',
    parentDepotName: 'Leeds',
    heroText: 'Buy shipping containers in Bradford with delivery from our Leeds depot. Secure new and used containers for West Yorkshire homes, yards and sites.',
    areaDescription: 'Bradford is close to our Leeds depot via the M62 and local West Yorkshire routes. We deliver 10ft, 20ft and 40ft containers to commercial premises, building projects, farms and private sites across Bradford, Keighley and the surrounding area.',
    deliveryInfo: 'Bradford deliveries are usually arranged within 2–4 working days from Leeds once stock and access are confirmed. Low-loaders can position containers on suitable hard-standing.',
    extraFaqs: [
      {
        question: 'Do you deliver shipping containers to Bradford?',
        answer: 'Yes. Our Leeds depot supplies shipping containers throughout Bradford and wider West Yorkshire. Call 07793 251550 for current stock and a delivery quote.',
      },
      {
        question: 'What container sizes are available in Bradford?',
        answer: 'We supply 10ft, 20ft and 40ft containers in new 1-trip and quality used grades, delivered from Leeds to your Bradford site.',
      },
    ],
  },
  {
    slug: 'york',
    name: 'York',
    parentDepotSlug: 'leeds',
    parentDepotName: 'Leeds',
    heroText: 'Shipping containers for sale in York, delivered from our Leeds depot across North Yorkshire. Quality 10ft, 20ft and 40ft stock at clear prices.',
    areaDescription: 'York is well placed for container delivery from our Leeds depot via the A64 and A1(M). We supply containers to York businesses, agricultural sites, construction projects and private customers across the city and nearby North Yorkshire villages.',
    deliveryInfo: 'York deliveries typically take 2–4 working days from Leeds, depending on stock, route and site access. We confirm delivery costs upfront so you know exactly what to expect.',
    extraFaqs: [
      {
        question: 'Can I buy a shipping container in York?',
        answer: 'Yes. We sell new and used 10ft, 20ft and 40ft shipping containers delivered from our Leeds depot to York and surrounding North Yorkshire locations.',
      },
      {
        question: 'How much is container delivery to York?',
        answer: 'Delivery depends on your exact postcode, access and whether a crane lift is required. We provide a clear, no-obligation quote from our Leeds depot before you order.',
      },
    ],
  },
  {
    slug: 'hull',
    name: 'Hull',
    parentDepotSlug: 'leeds',
    parentDepotName: 'Leeds',
    heroText: 'Buy shipping containers in Hull with delivery from our Leeds depot. New and used 10ft, 20ft and 40ft containers for East Yorkshire sites.',
    areaDescription: 'Hull and the wider East Yorkshire area are covered from our Leeds depot via the M62 and A63. We supply containers for storage, trade yards, construction compounds and agricultural use across Hull, Beverley and nearby locations.',
    deliveryInfo: 'Most Hull deliveries can be scheduled within 2–4 working days from Leeds once stock and suitable access are confirmed. Ask us for a delivery quote tailored to your site.',
    extraFaqs: [
      {
        question: 'Do you deliver containers to Hull?',
        answer: 'Yes. We deliver 10ft, 20ft and 40ft shipping containers from our Leeds depot to Hull and across East Yorkshire.',
      },
      {
        question: 'Do you sell used containers in Hull?',
        answer: 'Yes. Quality used and new 1-trip containers are available, including popular 20ft units. Contact us for current Leeds stock and delivery pricing to Hull.',
      },
    ],
  },
  {
    slug: 'harrogate',
    name: 'Harrogate',
    parentDepotSlug: 'leeds',
    parentDepotName: 'Leeds',
    heroText: 'Shipping containers for sale in Harrogate, supplied from our Leeds depot for North Yorkshire homes, businesses, farms and construction sites.',
    areaDescription: 'Harrogate is a straightforward North Yorkshire delivery area from our Leeds depot. We provide secure shipping containers for domestic storage, commercial yards, rural properties and building sites across Harrogate, Knaresborough and the surrounding area.',
    deliveryInfo: 'Harrogate deliveries are commonly arranged within 2–4 working days from Leeds, subject to availability and access. We will check site suitability before confirming your delivery.',
    extraFaqs: [
      {
        question: 'Can you deliver a container to Harrogate?',
        answer: 'Yes. Our Leeds depot delivers containers to Harrogate and nearby North Yorkshire addresses. Let us know about your entrance width, ground conditions and overhead cables when you enquire.',
      },
      {
        question: 'What is the best container size for a Harrogate property?',
        answer: 'A 10ft or 20ft container is often suitable for private storage, while businesses and larger sites may prefer 20ft or 40ft units. We can help you choose based on the space available.',
      },
    ],
  },
  {
    slug: 'wakefield',
    name: 'Wakefield',
    parentDepotSlug: 'leeds',
    parentDepotName: 'Leeds',
    heroText: 'Shipping containers for sale in Wakefield, delivered from our Leeds depot with fast, clear West Yorkshire pricing for new and used stock.',
    areaDescription: 'Wakefield sits close to the M1 and M62 network, making it a natural local delivery area for our Leeds depot. We supply containers to Wakefield businesses, construction sites, farms and homeowners who need secure, weatherproof storage.',
    deliveryInfo: 'Wakefield and nearby West Yorkshire postcodes are usually reachable within 2–4 working days from Leeds, depending on stock and access requirements.',
    extraFaqs: [
      {
        question: 'Do you sell containers in Wakefield?',
        answer: 'Yes. We supply new and used 10ft, 20ft and 40ft containers from our Leeds depot and deliver them throughout Wakefield and nearby areas.',
      },
      {
        question: 'Can a container be placed on my Wakefield site?',
        answer: 'Usually, provided the site has suitable access and level hard-standing. We will ask about gates, turning space, slopes and overhead obstructions before arranging delivery.',
      },
    ],
  },
]

export const teessideTowns = defineDepotTowns('teesside', 'Teesside', [
  {
    slug: 'middlesbrough',
    name: 'Middlesbrough',
    heroText: 'Shipping containers for sale in Middlesbrough, supplied from our Teesside depot for business, construction and private storage.',
    areaDescription: 'Middlesbrough is the closest major town to our Teesside base on Westerby Road. We supply new and used containers across the town, from industrial sites near the A66 to private and commercial addresses around the wider TS postcode area.',
    deliveryInfo: 'Local Middlesbrough deliveries use the A66, A19 and surrounding industrial routes. We confirm entrance width, working space and ground conditions before assigning the delivery vehicle.',
  },
  {
    slug: 'stockton-on-tees',
    name: 'Stockton-on-Tees',
    heroText: 'Buy 10ft, 20ft and 40ft shipping containers in Stockton-on-Tees with short-haul delivery from our Teesside depot.',
    areaDescription: 'Stockton-on-Tees sits directly west of our main Teesside yard and is a regular delivery area for site storage, trade yards, farms and private customers. The A66 provides a practical route across the borough.',
    deliveryInfo: 'We quote delivery to the exact Stockton postcode and placement point. Urban streets, industrial estates and rural edges each need different access checks, so site photos are useful when you enquire.',
  },
  {
    slug: 'hartlepool',
    name: 'Hartlepool',
    heroText: 'Shipping containers for sale in Hartlepool, delivered from our Teesside depot for coastal, industrial and commercial sites.',
    areaDescription: 'Hartlepool is within straightforward delivery range of Teesside via the A19 and A689. We supply secure containers to port-related businesses, construction sites, farms and customers needing extra storage around the town.',
    deliveryInfo: 'Delivery is priced using your Hartlepool postcode, access and lifting requirements. Restricted yards and coastal sites should provide clear dimensions and photographs before booking.',
  },
  {
    slug: 'darlington',
    name: 'Darlington',
    heroText: 'New and used shipping containers for sale in Darlington with delivery from our Teesside depot via the A66 corridor.',
    areaDescription: 'Darlington is a key delivery area west of Teesside, well connected by the A66. We supply containers to industrial estates, building projects, agricultural sites and private land across Darlington and nearby County Durham.',
    deliveryInfo: 'We calculate the delivered price for your exact Darlington address. Rural lanes, gateways and soft ground may affect the vehicle choice, so we review access before confirming a date.',
  },
])

export const felixstoweTowns = defineDepotTowns('felixstowe', 'Felixstowe', [
  {
    slug: 'ipswich',
    name: 'Ipswich',
    heroText: 'Shipping containers for sale in Ipswich with delivery from our Felixstowe depot and access to new and used port stock.',
    areaDescription: 'Ipswich is a short run inland from Felixstowe along the A14. We supply containers for commercial yards, construction projects, farms and private storage across Ipswich and the surrounding Suffolk villages.',
    deliveryInfo: 'Short-haul delivery from Felixstowe helps keep Ipswich transport costs competitive. We still need the postcode, entrance dimensions and intended position to provide an accurate quote.',
  },
  {
    slug: 'norwich',
    name: 'Norwich',
    heroText: 'Buy shipping containers in Norwich with delivery from Felixstowe across Norfolk and the wider East Anglia region.',
    areaDescription: 'Norwich customers can access container stock through our Felixstowe depot using routes through Suffolk and Norfolk. We supply agricultural, commercial, construction and private sites in and around the city.',
    deliveryInfo: 'The final price depends on the Norwich postcode and route, particularly for rural sites outside the city. Tell us about narrow lanes, gates, trees and overhead lines when requesting a quote.',
  },
  {
    slug: 'colchester',
    name: 'Colchester',
    heroText: 'New and used shipping containers for sale in Colchester, delivered from our Felixstowe depot via the A12 and A14.',
    areaDescription: 'Colchester is well positioned between our Felixstowe and Tilbury locations. Felixstowe provides practical access to port stock for customers across north Essex, including farms, yards and development sites.',
    deliveryInfo: 'We plan Colchester deliveries using the A12 and local approaches. Urban restrictions, residential access and rural ground conditions are checked before the delivery vehicle is booked.',
  },
  {
    slug: 'cambridge',
    name: 'Cambridge',
    heroText: 'Shipping containers for sale in Cambridge with delivery from our Felixstowe depot across Cambridgeshire.',
    areaDescription: 'Cambridge and nearby Cambridgeshire sites are served from Felixstowe via the A14 corridor. We supply containers for research, construction, agricultural and general storage uses across the city and surrounding business parks.',
    deliveryInfo: 'Cambridge deliveries can involve controlled streets, busy sites or rural approaches. Send the full postcode and access details so we can quote the correct vehicle and placement method.',
  },
])

export const tilburyTowns = defineDepotTowns('tilbury', 'Tilbury', [
  {
    slug: 'basildon',
    name: 'Basildon',
    heroText: 'Shipping containers for sale in Basildon with local delivery from our Tilbury depot across south Essex.',
    areaDescription: 'Basildon is within a short delivery radius of Tilbury through the A13 corridor. We supply containers to industrial estates, construction sites, commercial yards and private customers across the town.',
    deliveryInfo: 'We price Basildon delivery using the exact postcode, entrance and placement point. Busy estates and restricted sites may need additional turning or parking information.',
  },
  {
    slug: 'chelmsford',
    name: 'Chelmsford',
    heroText: 'Buy new and used shipping containers in Chelmsford with delivery from our Tilbury depot across central Essex.',
    areaDescription: 'Chelmsford is reached from Tilbury through the south and central Essex road network. We supply secure storage containers for businesses, building sites, farms and private properties in the city and nearby villages.',
    deliveryInfo: 'Urban streets and rural approaches around Chelmsford require different delivery vehicles. We confirm route access, overhead clearance and firm working ground before booking.',
  },
  {
    slug: 'dartford',
    name: 'Dartford',
    heroText: 'Shipping containers for sale in Dartford, supplied from our Tilbury depot across the Thames Estuary.',
    areaDescription: 'Dartford sits opposite Tilbury across the Thames and is a practical Kent delivery area via the crossing and M25. We serve logistics sites, industrial parks, construction projects and private buyers around Dartford.',
    deliveryInfo: 'Crossing conditions and local traffic can affect scheduling, so delivery is quoted for the exact Dartford site. Restricted yards should provide entrance and turning-space measurements.',
  },
  {
    slug: 'london',
    name: 'London',
    heroText: 'Shipping containers for sale in London with planned urban delivery from our Tilbury depot on the Thames Estuary.',
    areaDescription: 'Tilbury is our principal supply point for Greater London. We arrange container sales for commercial premises, developments, schools and suitable private sites across the capital without claiming a separate central London yard.',
    deliveryInfo: 'London delivery needs careful planning for vehicle restrictions, parking, timing, overhead clearance and crane working space. The quote reflects the postcode and any local charges or access requirements.',
  },
])

export const southamptonTowns = defineDepotTowns('southampton', 'Southampton', [
  {
    slug: 'portsmouth',
    name: 'Portsmouth',
    heroText: 'Shipping containers for sale in Portsmouth with delivery from our Southampton depot along the M27 corridor.',
    areaDescription: 'Portsmouth is a natural South Coast delivery area from Southampton. We supply containers to port-related businesses, commercial yards, construction sites and suitable private properties across Portsmouth and Havant.',
    deliveryInfo: 'Delivery is planned around the M27 and local city access. Tight streets, parking and limited working space should be documented with measurements and photographs.',
  },
  {
    slug: 'bournemouth',
    name: 'Bournemouth',
    heroText: 'Buy new and used shipping containers in Bournemouth with delivery from our Southampton South Coast depot.',
    areaDescription: 'Bournemouth and the wider Dorset coast are served west from Southampton through the M27 and A31. We supply storage containers for hospitality, construction, trade and private use across the conurbation.',
    deliveryInfo: 'Coastal traffic, residential streets and restricted sites can influence Bournemouth delivery. We quote against the full postcode, access route and placement requirements.',
  },
  {
    slug: 'winchester',
    name: 'Winchester',
    heroText: 'Shipping containers for sale in Winchester with short-haul delivery from our Southampton depot.',
    areaDescription: 'Winchester sits north of Southampton on the M3 and is well placed for delivery from our South Coast stock. We supply businesses, farms, schools, building sites and private customers across the city and rural Hampshire.',
    deliveryInfo: 'Central Winchester and rural Hampshire sites present different access challenges. Send gate widths, ground details and overhead-clearance information for an accurate delivery plan.',
  },
  {
    slug: 'salisbury',
    name: 'Salisbury',
    heroText: 'Shipping containers for sale in Salisbury, delivered from our Southampton depot across south Wiltshire.',
    areaDescription: 'Salisbury is within practical reach of Southampton through the Test Valley and south Wiltshire road network. Containers are available for farms, commercial sites, construction projects and private storage around the city.',
    deliveryInfo: 'Rural lanes and site entrances are important when planning Salisbury deliveries. We review the route, turning area and final container position before confirming the vehicle.',
  },
])

export const liverpoolTowns = defineDepotTowns('liverpool', 'Liverpool', [
  {
    slug: 'wirral',
    name: 'Wirral',
    heroText: 'Shipping containers for sale across the Wirral with delivery from our Liverpool depot on the Mersey.',
    areaDescription: 'The Wirral is a core delivery area for our Liverpool depot. We supply containers to commercial premises, construction projects, farms and suitable private sites from Birkenhead to the western peninsula.',
    deliveryInfo: 'Mersey crossings and the final local route are included when we price delivery. Tell us about narrow roads, gates and working space before the job is scheduled.',
  },
  {
    slug: 'chester',
    name: 'Chester',
    heroText: 'Buy shipping containers in Chester with delivery from our Liverpool depot across Cheshire.',
    areaDescription: 'Chester is reached from Liverpool through the M53 and surrounding Cheshire routes. We supply 10ft, 20ft and 40ft units to business parks, building sites, agricultural customers and private land.',
    deliveryInfo: 'Historic streets and rural approaches around Chester can restrict larger vehicles. We use the postcode, access measurements and site photographs to quote the correct delivery method.',
  },
  {
    slug: 'warrington',
    name: 'Warrington',
    heroText: 'Shipping containers for sale in Warrington, supplied from our Liverpool depot along the M62 corridor.',
    areaDescription: 'Warrington sits between Liverpool and Manchester and is well connected to our Merseyside stock. We serve logistics facilities, industrial estates, construction sites and private buyers around the town.',
    deliveryInfo: 'We quote delivery for the exact Warrington postcode and placement area. Busy commercial sites should confirm booking rules, entrance size and available turning room.',
  },
  {
    slug: 'preston',
    name: 'Preston',
    heroText: 'New and used shipping containers for sale in Preston with delivery from our Liverpool North West depot.',
    areaDescription: 'Preston and central Lancashire are served north from Liverpool using the M58 and M6 network. We supply containers for manufacturing, construction, agriculture and general secure storage.',
    deliveryInfo: 'Delivery costs depend on the Preston postcode and the site approach. Rural Lancashire destinations should flag narrow lanes, verges, gradients and soft ground.',
  },
])

export const manchesterTowns = defineDepotTowns('manchester', 'Manchester', [
  {
    slug: 'salford',
    name: 'Salford',
    heroText: 'Shipping containers for sale in Salford with local delivery from our Manchester depot.',
    areaDescription: 'Salford is directly within our Greater Manchester delivery area. We supply secure containers for regeneration projects, industrial sites, businesses and suitable private premises across Salford and Eccles.',
    deliveryInfo: 'Urban access, parked vehicles and restricted working space can affect delivery in Salford. We confirm the route and lift area before allocating a vehicle.',
  },
  {
    slug: 'stockport',
    name: 'Stockport',
    heroText: 'Buy 10ft, 20ft and 40ft shipping containers in Stockport with delivery from our Manchester depot.',
    areaDescription: 'Stockport is served from Manchester through the M60 and A6 corridors. Containers are available for commercial yards, construction projects, workshops and private storage across the borough.',
    deliveryInfo: 'Some Stockport sites have sloping approaches or limited turning room. Send the exact postcode, entrance dimensions and intended position so we can plan delivery correctly.',
  },
  {
    slug: 'bolton',
    name: 'Bolton',
    heroText: 'Shipping containers for sale in Bolton with delivery from our Greater Manchester depot.',
    areaDescription: 'Bolton lies north-west of Manchester with strong motorway access for container haulage. We supply businesses, builders, farms and private customers across Bolton and nearby towns.',
    deliveryInfo: 'Bolton delivery is priced for the full postcode and site conditions. Urban premises and rural edges may require different vehicle and crane arrangements.',
  },
  {
    slug: 'rochdale',
    name: 'Rochdale',
    heroText: 'New and used shipping containers for sale in Rochdale, delivered from our Manchester depot.',
    areaDescription: 'Rochdale is linked to Manchester by the M62 and is a practical delivery area for our North West depot. We serve industrial estates, construction sites, farms and private land around the borough.',
    deliveryInfo: 'Gradients, narrow approaches and firm standing are important around Rochdale and the Pennine edge. We check these details before confirming the delivery plan.',
  },
])

export const doncasterTowns = defineDepotTowns('doncaster', 'Doncaster', [
  {
    slug: 'rotherham',
    name: 'Rotherham',
    heroText: 'Shipping containers for sale in Rotherham with delivery from our Doncaster depot across South Yorkshire.',
    areaDescription: 'Rotherham is a short run from Doncaster along the M18. We supply containers to manufacturing sites, business yards, construction projects and suitable private land across the borough.',
    deliveryInfo: 'M18 access keeps the main haul straightforward, while the final Rotherham site determines the vehicle needed. We review entrance width, turning space and overhead clearance.',
  },
  {
    slug: 'barnsley',
    name: 'Barnsley',
    heroText: 'Buy new and used shipping containers in Barnsley with delivery from our Doncaster depot.',
    areaDescription: 'Barnsley is served from Doncaster through South Yorkshire routes connecting the M18, A1(M) and M1. Containers are available for industrial, agricultural, construction and private storage use.',
    deliveryInfo: 'Town-centre and rural Barnsley sites need different access planning. Send photographs and measurements so we can quote haulage and placement accurately.',
  },
  {
    slug: 'worksop',
    name: 'Worksop',
    heroText: 'Shipping containers for sale in Worksop, delivered from our Doncaster depot into north Nottinghamshire.',
    areaDescription: 'Worksop sits south of Doncaster with direct A1 access, making it a practical local delivery area. We serve distribution, manufacturing, building and agricultural sites around the town.',
    deliveryInfo: 'Delivery is calculated for the Worksop postcode and site approach. Rural locations should flag narrow gateways, weak verges or restricted turning areas.',
  },
  {
    slug: 'retford',
    name: 'Retford',
    heroText: 'Shipping containers for sale in Retford with delivery from our Doncaster South Yorkshire depot.',
    areaDescription: 'Retford is connected to Doncaster by the A1 corridor. We supply 10ft, 20ft and 40ft containers for farms, trade premises, development sites and private storage across the surrounding district.',
    deliveryInfo: 'We check access and ground conditions before scheduling Retford deliveries. The delivered price includes the planned haul and any crane-assisted placement required.',
  },
])

export const newcastleTowns = defineDepotTowns('newcastle', 'Newcastle', [
  {
    slug: 'gateshead',
    name: 'Gateshead',
    heroText: 'Shipping containers for sale in Gateshead with local delivery from our Newcastle depot.',
    areaDescription: 'Gateshead sits directly across the Tyne from Newcastle and is a core delivery area for our Tyneside depot. We supply industrial estates, construction projects, businesses and suitable private sites.',
    deliveryInfo: 'Gateshead orders are supplied from Newcastle. A short journey across Tyneside still needs enough room at the destination for the delivery vehicle and unloading equipment. Send the site postcode, entrance measurements and photos of the approach; include any shared access, parked vehicles or overhead obstructions.',
    extraFaqs: [
      {
        question: 'Can you deliver a container into a shared Gateshead yard?',
        answer: 'We need to check the access and working area first. Tell us when the entrance is available, whether other businesses share the route, and where the vehicle can stand while unloading. We confirm a suitable delivery plan before booking.',
      },
      {
        question: 'Should I choose a 10ft or 20ft container for a Gateshead site?',
        answer: 'Compare the external dimensions with the space available for the container and its open doors. A 10ft container takes up less ground, while a 20ft provides more storage. Both still need suitable vehicle access; a smaller container does not automatically make a restricted site accessible.',
      },
    ],
  },
  {
    slug: 'sunderland',
    name: 'Sunderland',
    heroText: 'Buy shipping containers in Sunderland with delivery from our Newcastle depot across Wearside.',
    areaDescription: 'Sunderland is served from Newcastle via the A19 and local Wearside routes. Containers are available for port-related businesses, manufacturing, construction and general storage across the city.',
    deliveryInfo: 'We quote the complete delivery to your Sunderland postcode. Site entrances, parked vehicles, overhead cables and placement distance are checked in advance.',
  },
  {
    slug: 'durham',
    name: 'Durham',
    heroText: 'New and used shipping containers for sale in Durham with delivery from our Newcastle depot.',
    areaDescription: 'Durham and the surrounding county are within practical delivery range of Newcastle through the A1(M). We serve universities, businesses, construction sites, farms and private customers.',
    deliveryInfo: 'Central Durham restrictions and rural County Durham lanes require careful route planning. Send the postcode, dimensions and site photographs for an accurate quote.',
  },
  {
    slug: 'morpeth',
    name: 'Morpeth',
    heroText: 'Shipping containers for sale in Morpeth, delivered north from our Newcastle depot into Northumberland.',
    areaDescription: 'Morpeth is reached directly from Newcastle along the A1 and provides a useful gateway to customers across south and central Northumberland. We supply farms, businesses, builders and private landowners.',
    deliveryInfo: 'Rural Northumberland sites may involve narrow lanes, gradients and soft ground. We check the complete approach and working area before booking a Morpeth delivery.',
  },
])

export const imminghamTowns = defineDepotTowns('immingham', 'Immingham', [
  {
    slug: 'grimsby',
    name: 'Grimsby',
    heroText: 'Shipping containers for sale in Grimsby with short-haul delivery from our Immingham depot.',
    areaDescription: 'Grimsby neighbours Immingham on the Humber and is one of the closest service areas for our port depot. We supply containers to seafood, logistics, industrial, construction and private customers.',
    deliveryInfo: 'Local delivery is quoted for the exact Grimsby site and placement point. Port and industrial rules should be provided when you enquire so the correct vehicle can be arranged.',
  },
  {
    slug: 'scunthorpe',
    name: 'Scunthorpe',
    heroText: 'Buy shipping containers in Scunthorpe with delivery from our Immingham depot across North Lincolnshire.',
    areaDescription: 'Scunthorpe is connected to Immingham by the M180 and is a regular North Lincolnshire delivery area. We serve steel, manufacturing, construction, agricultural and general storage sites.',
    deliveryInfo: 'The M180 covers the main haul, while access at the Scunthorpe address determines the final cost and vehicle. We confirm all site details before delivery.',
  },
  {
    slug: 'lincoln',
    name: 'Lincoln',
    heroText: 'New and used shipping containers for sale in Lincoln with delivery from our Immingham depot.',
    areaDescription: 'Lincoln is served south from Immingham through the A15 corridor. Containers are available for city businesses, construction projects, farms and private customers across central Lincolnshire.',
    deliveryInfo: 'Historic streets, rural lanes and site ground conditions can all influence Lincoln delivery. Send accurate access information so we can plan the route and placement.',
  },
  {
    slug: 'cleethorpes',
    name: 'Cleethorpes',
    heroText: 'Shipping containers for sale in Cleethorpes with local delivery from our Immingham depot.',
    areaDescription: 'Cleethorpes sits within the immediate Humber delivery area of Immingham. We supply secure containers for hospitality, trade, construction and suitable private storage around the coastal town.',
    deliveryInfo: 'Residential streets and coastal sites may have limited access or working space. We quote Cleethorpes delivery after checking the postcode, entrance and final position.',
  },
])

export const newportTowns = defineDepotTowns('newport', 'Newport', [
  {
    slug: 'cardiff',
    name: 'Cardiff',
    heroText: 'Shipping containers for sale in Cardiff with delivery from our Newport depot along the M4.',
    areaDescription: 'Cardiff is a short run west of Newport and is a core South Wales delivery area. We supply containers to commercial premises, construction projects, education sites and suitable private land across the capital.',
    deliveryInfo: 'Urban restrictions, parking and crane working space can affect Cardiff delivery. We confirm the postcode, approach and placement requirements before quoting.',
  },
  {
    slug: 'swansea',
    name: 'Swansea',
    heroText: 'Buy new and used shipping containers in Swansea with delivery from our Newport South Wales depot.',
    areaDescription: 'Swansea is served west from Newport along the M4 corridor. We supply 10ft, 20ft and 40ft containers for port, industrial, construction, agricultural and private storage uses.',
    deliveryInfo: 'The final Swansea route and site access determine the delivery price. Valley roads, gradients and restricted yards should be described clearly when requesting a quote.',
  },
  {
    slug: 'bridgend',
    name: 'Bridgend',
    heroText: 'Shipping containers for sale in Bridgend, delivered from our Newport depot across the South Wales M4 corridor.',
    areaDescription: 'Bridgend sits between Cardiff and Swansea and is well connected to our Newport stock. We serve industrial estates, distribution sites, builders, farms and private buyers across the county borough.',
    deliveryInfo: 'We calculate delivery for the full Bridgend postcode and placement area. Rural or valley-edge sites should provide gate widths, gradients and ground details.',
  },
  {
    slug: 'monmouth',
    name: 'Monmouth',
    heroText: 'Shipping containers for sale in Monmouth with delivery from our Newport depot through the A449 corridor.',
    areaDescription: 'Monmouth and the surrounding border area are served north from Newport using the A449 and A40. We supply containers to farms, rural businesses, construction sites and private properties.',
    deliveryInfo: 'Rural Monmouthshire routes can involve narrow lanes, bridges and limited turning space. We review the complete approach and firm standing before confirming delivery.',
  },
])

export const bathgateTowns = defineDepotTowns('bathgate', 'Bathgate', [
  {
    slug: 'edinburgh',
    name: 'Edinburgh',
    heroText: 'Shipping containers for sale in Edinburgh with delivery from our Bathgate depot in West Lothian.',
    areaDescription: 'Edinburgh is served east from Bathgate along the M8 and local city routes. We supply containers for commercial, construction, education and suitable private sites across the capital and the Lothians.',
    deliveryInfo: 'Edinburgh deliveries are supplied from Bathgate via the M8 and the approach suitable for your postcode. For city sites, tell us about delivery windows, parking restrictions and the space available for unloading. For sites outside the city, include gateway widths, gradients and ground conditions. The date and delivery charge are confirmed after the access review.',
    extraFaqs: [
      {
        question: 'Can you deliver a container to a restricted Edinburgh site?',
        answer: 'Send the exact postcode and photos of the full approach and unloading position. Tell us about timed access, parking restrictions and any permissions you have arranged. We check the vehicle and working space before confirming whether delivery is possible.',
      },
      {
        question: 'Is Edinburgh delivery included in the container price?',
        answer: 'No. The published starting prices are for the container only, plus VAT. Delivery from Bathgate is quoted for your site and unloading requirements, so you can see the container cost, delivery and VAT before placing an order.',
      },
    ],
  },
  {
    slug: 'glasgow',
    name: 'Glasgow',
    heroText: 'Buy new and used shipping containers in Glasgow with delivery from our Bathgate depot across central Scotland.',
    areaDescription: 'Glasgow is connected to Bathgate by the M8, giving customers access to Scottish stock without a long-distance haul from England. We serve business, industrial, construction and private sites.',
    deliveryInfo: 'Glasgow delivery is priced for the postcode, access route and placement method. Restricted streets and busy commercial premises need additional planning information.',
  },
  {
    slug: 'livingston',
    name: 'Livingston',
    heroText: 'Shipping containers for sale in Livingston with short-haul delivery from our nearby Bathgate depot.',
    areaDescription: 'Livingston is one of the closest major service areas to Bathgate. We supply secure containers to distribution centres, industrial estates, building projects and suitable private premises across West Lothian.',
    deliveryInfo: 'Short local routes help keep Livingston haulage competitive. We still confirm entrance width, turning room, overhead clearance and the final position before delivery.',
  },
  {
    slug: 'falkirk',
    name: 'Falkirk',
    heroText: 'Shipping containers for sale in Falkirk, delivered from our Bathgate depot across Scotland\'s central belt.',
    areaDescription: 'Falkirk is reached from Bathgate through the M8 and M9 network. Containers are available for industrial sites, businesses, construction, agriculture and private storage around the town.',
    deliveryInfo: 'We quote Falkirk delivery using the exact site and access requirements. Rural edges and restricted industrial premises may need different vehicle arrangements.',
  },
])

const townsByDepot: Record<string, DepotTown[]> = {
  birmingham: birminghamTowns,
  bathgate: bathgateTowns,
  doncaster: doncasterTowns,
  felixstowe: felixstoweTowns,
  immingham: imminghamTowns,
  leeds: leedsTowns,
  liverpool: liverpoolTowns,
  manchester: manchesterTowns,
  newcastle: newcastleTowns,
  newport: newportTowns,
  southampton: southamptonTowns,
  teesside: teessideTowns,
  tilbury: tilburyTowns,
}

export function townsForDepot(depotSlug: string): DepotTown[] {
  return townsByDepot[depotSlug] ?? []
}

export function getTownBySlugs(depotSlug: string, townSlug: string): DepotTown | undefined {
  return townsForDepot(depotSlug).find(t => t.slug === townSlug)
}

export function townPagePath(depotSlug: string, townSlug: string): string {
  return `/depots/${depotSlug}/${townSlug}`
}

export function townPageUrl(depotSlug: string, townSlug: string): string {
  return `${SITE_URL}${townPagePath(depotSlug, townSlug)}`
}

export function allDepotTowns(): DepotTown[] {
  return Object.values(townsByDepot).flat()
}
