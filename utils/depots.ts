export const SITE_URL = 'https://www.roseberrycontainers.com'

export type DepotNearby = {
  slug: string
  name: string
}

export type Depot = {
  slug: string
  name: string
  region: string
  isHQ?: boolean
  highlight?: string
  heroText: string
  areaDescription: string
  containerInfo: string
  deliveryInfo: string
  /** Main road corridors used to describe local delivery coverage */
  deliveryRoutes: string
  /** Location-specific access issue customers should disclose before booking */
  accessConsiderations: string
  nearbyDepots: DepotNearby[]
  addressLocality: string
  addressRegion: string
  streetAddress?: string
  postalCode?: string
  /** Towns and counties served, used in JSON-LD areaServed */
  areasServed?: string[]
  /** Optional hero background image path (e.g. /images/depots/newcastle-hero.jpg) */
  heroImage?: string
  /** Extra FAQs appended after the standard depot FAQs */
  extraFaqs?: { question: string; answer: string }[]
}

export const depots: Depot[] = [
  {
    slug: 'teesside',
    name: 'Teesside',
    region: 'North East England',
    isHQ: true,
    highlight: 'HQ: largest stock and fastest local delivery',
    heroImage: '/images/depots/teesside-hero.jpg',
    heroText: 'Roseberry Containers is based in Teesside, our home depot with the largest stock and fastest delivery times in the North East.',
    areaDescription: 'Teesside is our home and headquarters, serving Middlesbrough, Stockton-on-Tees, Hartlepool, Darlington and the wider North East region.',
    containerInfo: 'With direct access to our main yard on Westerby Rd, Middlesbrough, we hold a wide range of new and used 10ft, 20ft and 40ft shipping containers in stock. Whether you need a standard dry container, an open-top, or a specialist unit, we can usually supply from stock or source quickly.',
    deliveryInfo: 'We deliver across the whole North East, including County Durham, North Yorkshire and Northumberland. Our fleet of low-loaders can position containers precisely on your site.',
    deliveryRoutes: 'A19, A66 and A174 for Teesside, with onward routes into County Durham and North Yorkshire.',
    accessConsiderations: 'Industrial yards are usually straightforward, while rural North Yorkshire and County Durham sites may involve narrow lanes, soft verges or limited turning space.',
    nearbyDepots: [{ slug: 'newcastle', name: 'Newcastle' }, { slug: 'leeds', name: 'Leeds' }, { slug: 'immingham', name: 'Immingham' }],
    streetAddress: 'Westerby Rd',
    addressLocality: 'Middlesbrough',
    addressRegion: 'Teesside',
    postalCode: 'TS3 8TD',
    areasServed: ['Middlesbrough', 'Stockton-on-Tees', 'Hartlepool', 'Darlington', 'County Durham', 'North Yorkshire', 'Teesside'],
  },
  {
    slug: 'felixstowe',
    name: 'Felixstowe',
    region: 'Suffolk, East Anglia',
    highlight: 'Port depot with a large range of new stock',
    heroImage: '/images/depots/felixstowe-hero.jpg',
    heroText: "Felixstowe is the UK's busiest container port, giving us access to a large range of new and one-trip containers at competitive prices.",
    areaDescription: "Felixstowe in Suffolk is home to the UK's largest container port, handling around 40% of Britain's container trade. This makes it one of the best locations in the country to source shipping containers.",
    containerInfo: 'Our Felixstowe depot has direct access to containers arriving from major shipping lines, meaning excellent stock availability of new, one-trip and grade A used containers. We regularly have 10ft, 20ft and 40ft units available, including high-cube variants.',
    deliveryInfo: 'We deliver from Felixstowe across East Anglia, the South East and Greater London. Postcode areas covered include Suffolk, Norfolk, Essex, Cambridgeshire and surrounding counties.',
    deliveryRoutes: 'A14 and A12 for Suffolk and Essex, with onward connections towards Cambridge, Norfolk and Greater London.',
    accessConsiderations: 'Rural East Anglia deliveries can involve narrow lanes and restricted gateways. London-bound jobs may also need parking, timing and local restriction checks.',
    nearbyDepots: [{ slug: 'tilbury', name: 'Tilbury' }, { slug: 'southampton', name: 'Southampton' }],
    addressLocality: 'Felixstowe',
    addressRegion: 'Suffolk',
    areasServed: ['Felixstowe', 'Suffolk', 'Norfolk', 'Essex', 'Cambridgeshire', 'East Anglia'],
  },
  {
    slug: 'tilbury',
    name: 'Tilbury',
    region: 'Essex, Thames Estuary',
    highlight: 'Port depot serving Greater London',
    heroImage: '/images/depots/tilbury-hero.jpg',
    heroText: 'Our Tilbury depot on the Thames Estuary serves Greater London and the South East with fast delivery of quality shipping containers.',
    areaDescription: "Tilbury sits on the north bank of the Thames in Essex, just 25 miles from central London. It is one of the UK's major port complexes and a key hub for shipping container supply in the South East.",
    containerInfo: 'From Tilbury we supply containers throughout Greater London, Kent, Essex, Surrey and Hertfordshire. Stock includes standard dry containers, open-tops and refrigerated units in 20ft and 40ft sizes. New and used grades available.',
    deliveryInfo: 'Delivery is available across Greater London and all surrounding Home Counties. We can navigate urban environments including congestion charge zones and restricted access areas.',
    deliveryRoutes: 'A13 and M25 for Essex and Greater London, with onward routes into Kent, Surrey and Hertfordshire.',
    accessConsiderations: 'Urban deliveries may require checks for parking controls, restricted streets, parked vehicles, overhead cables and limited crane working space.',
    nearbyDepots: [{ slug: 'felixstowe', name: 'Felixstowe' }, { slug: 'southampton', name: 'Southampton' }],
    addressLocality: 'Tilbury',
    addressRegion: 'Essex',
    areasServed: ['Tilbury', 'Essex', 'Greater London', 'Kent', 'Surrey', 'Hertfordshire'],
  },
  {
    slug: 'southampton',
    name: 'Southampton',
    region: 'Hampshire, South Coast',
    highlight: 'Port depot for South Coast coverage',
    heroImage: '/images/depots/southampton-hero.jpg',
    heroText: "Southampton is one of the UK's busiest cruise and container ports. Our South Coast depot serves Hampshire, Dorset, Wiltshire and beyond.",
    areaDescription: "Southampton is a major port city on England's South Coast and an important hub for container logistics. Our depot here provides excellent coverage across southern England, making delivery fast and cost-effective.",
    containerInfo: 'We supply 10ft, 20ft and 40ft shipping containers from Southampton to customers across Hampshire, Dorset, Wiltshire, Somerset, Berkshire and the Isle of Wight. Both new one-trip containers and quality grade-A used stock are available.',
    deliveryInfo: 'Delivery from our Southampton depot typically reaches your site within 3-5 working days. We cover all of the South Coast, up through the M3 and M27 corridors and into the South West.',
    deliveryRoutes: 'M3, M27 and A31 for Hampshire and the South Coast, with onward routes into Dorset, Wiltshire and the South West.',
    accessConsiderations: 'Coastal and rural sites may have narrow approaches or soft ground. Isle of Wight deliveries also require separate ferry and timing arrangements.',
    nearbyDepots: [{ slug: 'tilbury', name: 'Tilbury' }, { slug: 'birmingham', name: 'Birmingham' }],
    addressLocality: 'Southampton',
    addressRegion: 'Hampshire',
    areasServed: ['Southampton', 'Hampshire', 'Dorset', 'Wiltshire', 'Somerset', 'Berkshire', 'Isle of Wight'],
  },
  {
    slug: 'birmingham',
    name: 'Birmingham',
    region: 'West Midlands',
    highlight: 'Midlands hub: fast delivery across the West Midlands',
    heroImage: '/images/depots/birmingham-hero.jpg',
    heroText: 'Our Birmingham depot sits at the centre of the UK motorway network, supplying shipping containers for sale across Birmingham, Coventry, Wolverhampton and the wider West Midlands.',
    areaDescription: "Birmingham is the UK's second largest city and the natural hub for container sales across the Midlands. From our West Midlands depot we cover Birmingham, Coventry, the Black Country, Leicestershire, Warwickshire and surrounding counties, so local customers get shorter delivery runs and clearer pricing.",
    containerInfo: 'From Birmingham we supply 10ft, 20ft and 40ft shipping containers to customers across the West Midlands, including Coventry, Wolverhampton, Oldbury, Tamworth, Leicester, Derby, Nottingham and Solihull. New 1-trip containers and quality grade-A used stock are regularly available, with low-grade 20ft units from £950 + VAT.',
    deliveryInfo: 'We deliver from our Birmingham depot via the M5, M6, M40 and M42 corridors across the West Midlands and into the East Midlands. Most Birmingham, Coventry and Black Country postcodes can be reached within 24–48 hours of order confirmation.',
    deliveryRoutes: 'M5, M6, M40 and M42 across the West Midlands, with M69 and A42 connections into the East Midlands.',
    accessConsiderations: 'City and Black Country sites often need checks for parked vehicles, restricted entrances and limited turning space before a delivery vehicle is assigned.',
    nearbyDepots: [{ slug: 'liverpool', name: 'Liverpool' }, { slug: 'southampton', name: 'Southampton' }, { slug: 'leeds', name: 'Leeds' }],
    addressLocality: 'Birmingham',
    addressRegion: 'West Midlands',
    areasServed: [
      'Birmingham',
      'Coventry',
      'Wolverhampton',
      'Oldbury',
      'Tamworth',
      'Solihull',
      'West Midlands',
      'Leicester',
      'Derby',
      'Nottingham',
      'Warwickshire',
      'Black Country',
    ],
    extraFaqs: [
      {
        question: 'Do you sell shipping containers in Coventry and the West Midlands?',
        answer: 'Yes. Our Birmingham depot supplies 10ft, 20ft and 40ft shipping containers for sale across Coventry, Wolverhampton, Oldbury, Tamworth, Leicester, Derby and the wider West Midlands. Call 07793 251550 for stock and a delivery quote to your postcode.',
      },
      {
        question: 'How quickly can you deliver a shipping container in Birmingham?',
        answer: 'Most Birmingham, Coventry and Black Country deliveries can be arranged within 24–48 hours of order confirmation, depending on stock and site access. We quote delivery clearly upfront with no hidden costs.',
      },
    ],
  },
  {
    slug: 'liverpool',
    name: 'Liverpool',
    region: 'Merseyside, North West',
    highlight: 'Port depot for North West coverage',
    heroImage: '/images/depots/liverpool-hero.jpg',
    heroText: "Liverpool's historic port heritage continues today. Our North West depot serves Merseyside, Greater Manchester, Cheshire and beyond.",
    areaDescription: "Liverpool's port on the River Mersey has been a centre of UK trade for centuries. Today it remains a key entry point for container traffic, and our depot here gives us strong stock levels and fast delivery across the North West.",
    containerInfo: 'From Liverpool we supply shipping containers to customers across Merseyside, Greater Manchester, Lancashire, Cheshire, North Wales and the wider North West. We stock 10ft, 20ft and 40ft units in new and used conditions.',
    deliveryInfo: 'Delivery across the North West is quick and competitive from our Liverpool depot. We regularly supply to Manchester, Preston, Chester, Wigan, Warrington and all surrounding areas.',
    deliveryRoutes: 'M57, M58, M62 and M56 across Merseyside, Greater Manchester and Cheshire, with onward routes into Lancashire and North Wales.',
    accessConsiderations: 'Urban yards may have restricted entrances or parked vehicles, while rural Cheshire, Lancashire and North Wales sites may need lane-width and ground-condition checks.',
    nearbyDepots: [{ slug: 'manchester', name: 'Manchester' }, { slug: 'leeds', name: 'Leeds' }, { slug: 'birmingham', name: 'Birmingham' }],
    addressLocality: 'Liverpool',
    addressRegion: 'Merseyside',
    areasServed: ['Liverpool', 'Merseyside', 'Greater Manchester', 'Lancashire', 'Cheshire', 'North Wales', 'Warrington', 'Wigan'],
  },
  {
    slug: 'manchester',
    name: 'Manchester',
    region: 'Greater Manchester, North West',
    highlight: 'North West hub for Greater Manchester delivery',
    heroText: 'Our Manchester depot supplies new and used shipping containers across Greater Manchester, Lancashire and Cheshire with clear delivered pricing.',
    areaDescription: 'Manchester sits at the centre of the North West motorway network. Our depot serves commercial yards, construction sites, farms and private customers across Greater Manchester and the surrounding counties.',
    containerInfo: 'From Manchester we supply 10ft, 20ft and 40ft shipping containers in new 1-trip, refurbished and used grades. We regularly arrange delivery to Salford, Stockport, Bolton, Oldham, Rochdale and nearby North West locations.',
    deliveryInfo: 'We quote delivery from Manchester using your postcode, site access and placement requirements. Most Greater Manchester destinations are reached via the M60, with connections to the M62, M56 and M6 for wider North West coverage.',
    deliveryRoutes: 'M60, M62, M56 and M6 across Greater Manchester, Cheshire and Lancashire.',
    accessConsiderations: 'City sites can have restricted entrances, parked vehicles and limited crane working space. Tell us about access controls, overhead cables and the intended placement area before booking.',
    nearbyDepots: [{ slug: 'liverpool', name: 'Liverpool' }, { slug: 'leeds', name: 'Leeds' }, { slug: 'birmingham', name: 'Birmingham' }],
    addressLocality: 'Manchester',
    addressRegion: 'Greater Manchester',
    areasServed: ['Manchester', 'Salford', 'Stockport', 'Bolton', 'Oldham', 'Rochdale', 'Greater Manchester', 'Cheshire', 'Lancashire'],
    extraFaqs: [
      {
        question: 'Where do you deliver shipping containers around Manchester?',
        answer: 'We arrange delivery across Manchester, Salford, Stockport, Bolton, Oldham, Rochdale and the wider Greater Manchester area. Send your postcode and site details for an accurate delivered price.',
      },
      {
        question: 'Can you place a container on a restricted Manchester site?',
        answer: 'Often, but the correct vehicle depends on entrance width, turning room, overhead clearance and the final position. Send measurements and site photos so we can check access before confirming delivery.',
      },
    ],
  },
  {
    slug: 'leeds',
    name: 'Leeds',
    region: 'West Yorkshire',
    highlight: 'Yorkshire hub for fast Northern delivery',
    heroImage: '/images/depots/leeds-hero.jpg',
    heroText: "Our Leeds depot serves Yorkshire and the wider North with fast, affordable container delivery across one of England's largest regions.",
    areaDescription: 'Leeds is the largest city in Yorkshire and a major commercial centre for the North of England. Our depot here provides excellent coverage of West Yorkshire, North Yorkshire, South Yorkshire and the surrounding areas.',
    containerInfo: 'We supply 10ft, 20ft and 40ft shipping containers from Leeds to customers across Yorkshire, including Sheffield, Bradford, Harrogate, Hull, York and surrounding areas. New, one-trip and quality used containers are regularly in stock.',
    deliveryInfo: "Yorkshire's excellent road network via the M1, M62 and A1(M) means we can deliver containers to most Yorkshire postcodes within 2-3 working days of order confirmation.",
    deliveryRoutes: 'M1, M62 and A1(M) across Yorkshire, with the A64 towards York and the east of the region.',
    accessConsiderations: 'City sites may have limited loading space, while farms and rural properties need suitable gateways, firm ground and clearance from trees or overhead cables.',
    nearbyDepots: [{ slug: 'doncaster', name: 'Doncaster' }, { slug: 'newcastle', name: 'Newcastle' }, { slug: 'teesside', name: 'Teesside' }, { slug: 'immingham', name: 'Immingham' }],
    addressLocality: 'Leeds',
    addressRegion: 'West Yorkshire',
    areasServed: [
      'Leeds',
      'Sheffield',
      'Bradford',
      'York',
      'Hull',
      'Harrogate',
      'Wakefield',
      'West Yorkshire',
      'South Yorkshire',
      'North Yorkshire',
      'East Yorkshire',
    ],
    extraFaqs: [
      {
        question: 'Do you deliver shipping containers across Yorkshire from Leeds?',
        answer: 'Yes. Our Leeds depot supplies 10ft, 20ft and 40ft shipping containers across West, South, North and East Yorkshire, including Sheffield, Bradford, York, Hull, Harrogate and Wakefield. Call 07793 251550 for stock and a delivery quote.',
      },
      {
        question: 'How quickly can you deliver a shipping container in Leeds and Yorkshire?',
        answer: 'Most Yorkshire deliveries can be arranged within 2–4 working days of order confirmation, depending on stock and site access. We quote delivery clearly upfront with no hidden costs.',
      },
    ],
  },
  {
    slug: 'doncaster',
    name: 'Doncaster',
    region: 'South Yorkshire',
    highlight: 'South Yorkshire hub near the A1 and M18',
    heroText: 'Our Doncaster depot supplies shipping containers across South Yorkshire, North Nottinghamshire and North Lincolnshire from a well-connected inland location.',
    areaDescription: 'Doncaster is positioned where the A1(M), M18 and M1 corridors meet, making it a practical base for container delivery across South Yorkshire and neighbouring parts of the East Midlands.',
    containerInfo: 'We supply 10ft, 20ft and 40ft containers from Doncaster in new 1-trip, refurbished and used conditions. Common delivery areas include Rotherham, Barnsley, Worksop, Retford and surrounding towns.',
    deliveryInfo: 'Delivery is quoted for the exact postcode and site. The Doncaster location gives direct access to South Yorkshire and fast onward routes into Nottinghamshire, Lincolnshire and the Humber region.',
    deliveryRoutes: 'A1(M), M18 and M1 across South Yorkshire, with A630, A638 and A19 connections to surrounding towns.',
    accessConsiderations: 'Industrial estates are often straightforward, while farms and rural sites may have narrow gateways, soft verges or limited turning space. We check the route and placement area before delivery.',
    nearbyDepots: [{ slug: 'leeds', name: 'Leeds' }, { slug: 'immingham', name: 'Immingham' }, { slug: 'manchester', name: 'Manchester' }],
    addressLocality: 'Doncaster',
    addressRegion: 'South Yorkshire',
    areasServed: ['Doncaster', 'Rotherham', 'Barnsley', 'Worksop', 'Retford', 'South Yorkshire', 'North Nottinghamshire', 'North Lincolnshire'],
    extraFaqs: [
      {
        question: 'Which areas are served from the Doncaster depot?',
        answer: 'We supply Doncaster, Rotherham, Barnsley, Worksop, Retford and surrounding South Yorkshire, Nottinghamshire and Lincolnshire postcodes. Delivery is priced for your exact address.',
      },
      {
        question: 'Why is Doncaster useful for container delivery?',
        answer: 'Doncaster has direct links to the A1(M), M18 and M1. That allows us to plan practical delivery routes across South Yorkshire and into neighbouring counties.',
      },
    ],
  },
  {
    slug: 'newcastle',
    name: 'Newcastle',
    region: 'Tyne & Wear, North East England',
    highlight: 'Tyneside hub for fast North East delivery',
    heroImage: '/images/depots/newcastle-hero.jpg',
    heroText: 'Our Newcastle depot on Tyneside serves Newcastle upon Tyne, Gateshead, Sunderland and the wider North East with quality shipping containers and competitive delivery.',
    areaDescription: 'Newcastle upon Tyne is the commercial heart of the North East, sitting on the River Tyne alongside Gateshead. Our Tyneside depot covers Tyne and Wear, Northumberland, County Durham and the wider North East. It suits customers who need containers without travelling to our Teesside HQ.',
    containerInfo: 'From Newcastle we supply 10ft, 20ft and 40ft shipping containers to customers across Tyneside, including Gateshead, Sunderland, South Shields, Durham, Hexham and Morpeth. New 1-trip containers and quality grade-A used stock are regularly available, with low-grade 20ft units from £950 + VAT.',
    deliveryInfo: 'We deliver from our Newcastle depot across Tyne and Wear, Northumberland and into southern Scotland via the A1 and A69 corridors. Most Tyneside and Wearside postcodes can be reached within 2–4 working days of order confirmation.',
    deliveryRoutes: 'A1, A19 and A69 across Tyneside, Wearside and Northumberland, with onward routes into County Durham and southern Scotland.',
    accessConsiderations: 'Central Tyneside jobs can have parking and working-space limits. Rural Northumberland deliveries may involve narrow lanes, gradients and soft ground.',
    nearbyDepots: [{ slug: 'teesside', name: 'Teesside' }, { slug: 'leeds', name: 'Leeds' }, { slug: 'immingham', name: 'Immingham' }],
    addressLocality: 'Newcastle upon Tyne',
    addressRegion: 'Tyne and Wear',
    areasServed: [
      'Newcastle upon Tyne',
      'Gateshead',
      'Sunderland',
      'South Shields',
      'North Shields',
      'Tyne and Wear',
      'Northumberland',
      'County Durham',
      'Tyneside',
      'Wearside',
    ],
  },
  {
    slug: 'immingham',
    name: 'Immingham',
    region: 'North Lincolnshire, Humber Estuary',
    highlight: 'Port depot for Humber and East Midlands coverage',
    heroImage: '/images/depots/immingham-hero.jpg',
    heroText: "Immingham is one of the UK's largest ports by tonnage. Our Humber Estuary depot serves Lincolnshire, Yorkshire and the East Midlands with competitive container prices.",
    areaDescription: "Immingham in North Lincolnshire sits on the south bank of the Humber Estuary, alongside the port of Grimsby. It is one of the UK's busiest deep-water ports and a key hub for container supply across the East Midlands and Northern England.",
    containerInfo: 'Our Immingham depot supplies 10ft, 20ft and 40ft shipping containers to customers across Lincolnshire, Humberside, Nottinghamshire, Derbyshire and the wider East Midlands. New 1-trip and quality used containers are regularly available, with low-grade 20ft units from £950 + VAT.',
    deliveryInfo: 'We deliver from Immingham across the Humber region, South Yorkshire, Nottinghamshire and into the East Midlands via the M180 and A1 corridors. Most local postcodes can be reached within 2-4 working days.',
    deliveryRoutes: 'A180 and M180 around the Humber, with A15 and A1 connections into Lincolnshire, South Yorkshire and the East Midlands.',
    accessConsiderations: 'Port and industrial sites are often suitable for larger vehicles, but farms and rural Lincolnshire properties may need gateway, verge and ground-condition checks.',
    nearbyDepots: [{ slug: 'doncaster', name: 'Doncaster' }, { slug: 'newcastle', name: 'Newcastle' }, { slug: 'teesside', name: 'Teesside' }, { slug: 'leeds', name: 'Leeds' }],
    addressLocality: 'Immingham',
    addressRegion: 'North Lincolnshire',
    areasServed: ['Immingham', 'Grimsby', 'North Lincolnshire', 'Lincolnshire', 'Humberside', 'South Yorkshire', 'Nottinghamshire', 'Derbyshire'],
  },
  {
    slug: 'newport',
    name: 'Newport',
    region: 'South Wales',
    highlight: 'South Wales depot for M4 corridor delivery',
    heroText: 'Our Newport depot serves South Wales and the Welsh borders with new and used shipping containers for business, site and private storage.',
    areaDescription: 'Newport is well placed on the M4 between Cardiff and the Severn crossings. Our South Wales depot gives customers across the region a practical source for containers without relying on a long haul from England or the North West.',
    containerInfo: 'From Newport we supply 10ft, 20ft and 40ft containers in new 1-trip, refurbished and used grades. We arrange delivery across Cardiff, Bridgend, Swansea, the Valleys, Monmouthshire and nearby border counties.',
    deliveryInfo: 'Delivery costs depend on the postcode, access and lifting requirements. Newport provides strong coverage along the M4 corridor and north through the A449 and A40 towards Monmouthshire and the border.',
    deliveryRoutes: 'M4 across South Wales, with A449 and A40 connections into Monmouthshire and the Welsh borders.',
    accessConsiderations: 'Valley and rural deliveries can involve steep approaches, narrow lanes and limited turning space. Send site measurements, ground details and photos so we can select a suitable vehicle.',
    nearbyDepots: [{ slug: 'birmingham', name: 'Birmingham' }, { slug: 'southampton', name: 'Southampton' }, { slug: 'liverpool', name: 'Liverpool' }],
    addressLocality: 'Newport',
    addressRegion: 'Wales',
    areasServed: ['Newport', 'Cardiff', 'Bridgend', 'Swansea', 'Monmouthshire', 'South Wales', 'Welsh Valleys', 'Welsh borders'],
    extraFaqs: [
      {
        question: 'Do you deliver shipping containers across South Wales?',
        answer: 'Yes. Our Newport depot serves Cardiff, Bridgend, Swansea, Monmouthshire, the Valleys and other South Wales locations. Contact us with your postcode for a delivered price.',
      },
      {
        question: 'Can you deliver to rural and valley sites in Wales?',
        answer: 'Often, provided the route and site are suitable for the delivery vehicle. We need entrance measurements, turning space, overhead clearance, ground conditions and clear photos before confirming the job.',
      },
    ],
  },
  {
    slug: 'bathgate',
    name: 'Bathgate',
    region: 'West Lothian, Scotland',
    highlight: 'Scotland depot for Edinburgh and Glasgow',
    heroImage: '/images/depots/bathgate-hero.jpg',
    heroText: 'Our Scottish depot in Bathgate, West Lothian, serves Edinburgh, Glasgow and the whole of central Scotland with quality shipping containers.',
    areaDescription: 'Bathgate in West Lothian sits between Edinburgh and Glasgow, making it well positioned to serve central Scotland. Our Scottish depot gives customers north of the border access to the same quality containers and service we provide across the rest of the UK.',
    containerInfo: 'From Bathgate we supply 10ft, 20ft and 40ft shipping containers to customers across Scotland, including Edinburgh, Glasgow, Stirling, Perth, Falkirk and the Highlands. We hold both new and used stock at this location.',
    deliveryInfo: 'We deliver throughout Scotland via the M8 and M9 corridors and northward. For remote Highland or island deliveries, please call us to discuss logistics and pricing.',
    deliveryRoutes: 'M8 and M9 across central Scotland, with M90 and A9 connections north towards Perth and the Highlands.',
    accessConsiderations: 'Remote, Highland and island deliveries need additional route planning. Rural sites should provide measurements for gateways, gradients, overhead cables and firm working ground.',
    nearbyDepots: [{ slug: 'leeds', name: 'Leeds' }, { slug: 'teesside', name: 'Teesside' }],
    addressLocality: 'Bathgate',
    addressRegion: 'West Lothian',
    areasServed: ['Bathgate', 'West Lothian', 'Edinburgh', 'Glasgow', 'Stirling', 'Perth', 'Falkirk', 'Scottish Highlands'],
  },
]

export const DEPOT_COUNT = depots.length

export const depotNames = depots.map(d => d.name)

/** Comma-separated depot names for meta descriptions and FAQ copy */
export function depotNamesList() {
  return depotNames.join(', ')
}

export function getDepotBySlug(slug: string) {
  return depots.find(d => d.slug === slug)
}

export function depotPagePath(slug: string) {
  return `/depots/${slug}`
}

export function depotPageUrl(slug: string) {
  return `${SITE_URL}/depots/${slug}`
}

export function depotSalesPagePath(slug: string) {
  return `/container-sales/${slug}`
}

export function depotSalesPageUrl(slug: string) {
  return `${SITE_URL}${depotSalesPagePath(slug)}`
}
