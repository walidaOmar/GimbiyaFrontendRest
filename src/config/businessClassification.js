// Single frontend classification source; the backend validates this path against its verified store classification.
export const BUSINESS_CLASSIFICATION = [
  { value: 'retail', label: 'Retail', businessType: 'retailer', marketTier: 'consumer', categories: [
    { value: 'Food & Grocery Retail', label: 'Food & Grocery Retail', subcategories: ['Supermarkets', 'Hypermarkets', 'Convenience Stores', 'Specialty Grocery (Bakery, Butcher)', 'Organic & Health Food Stores'] },
    { value: 'Apparel & Clothing Retail', label: 'Apparel & Clothing Retail', subcategories: ["Men's Clothing Boutiques", "Women's Fashion Boutiques", "Children's Wear Stores", 'Sportswear & Activewear Retailers', 'Bridal & Formal Wear Shops'] },
    { value: 'Footwear & Accessories', label: 'Footwear & Accessories', subcategories: ['Family Shoe Stores', 'Luxury Footwear Boutiques', 'Jewelry Stores', 'Luggage & Leather Goods', 'Watch Shops'] },
    { value: 'Home & Furniture Retail', label: 'Home & Furniture Retail', subcategories: ['Furniture Showrooms', 'Mattress Stores', 'Home Decor Boutiques', 'Lighting Shops', 'Floor Covering Centers'] },
    { value: 'Kitchen & Household Appliances', label: 'Kitchen & Household Appliances', subcategories: ['Major Appliance Retailers', 'Small Kitchen Appliance Shops', 'Cookware & Kitchenware Stores', 'Smart Home Tech Retail', 'Water Filtration Retailers'] },
    { value: 'Electronics & Technology Retail', label: 'Electronics & Technology Retail', subcategories: ['Consumer Electronics Chains', 'Mobile Phone & Accessories Shops', 'Computer Hardware Stores', 'Audio & Hi-Fi Equipment Shops', 'Camera & Photography Stores'] },
    { value: 'Health, Beauty & Personal Care', label: 'Health, Beauty & Personal Care', subcategories: ['Pharmacies & Drugstores', 'Cosmetics & Beauty Boutiques', 'Perfumeries', 'Optical Goods Retailers', 'Vitamin & Supplement Shops'] },
    { value: 'Sports, Outdoors & Recreation', label: 'Sports, Outdoors & Recreation', subcategories: ['General Sporting Goods Stores', 'Bicycle & Cycling Shops', 'Camping & Outdoor Gear Outlets', 'Fitness Equipment Retailers', 'Hunting & Fishing Supply Shops'] },
    { value: 'Hobby, Toys & Entertainment', label: 'Hobby, Toys & Entertainment', subcategories: ['Toy Stores', 'Hobby & Craft Supply Shops', 'Board Game & Comic Book Shops', 'Musical Instrument Stores', 'Video Game Retailers'] },
    { value: 'Books, Stationery & Office Supplies', label: 'Books, Stationery & Office Supplies', subcategories: ['General Bookstores', 'Academic & Medical Bookshops', 'Stationery Shops', 'Office Supply Retailers', 'Art Supply Stores'] },
    { value: 'Automotive & Marine Retail', label: 'Automotive & Marine Retail', subcategories: ['Auto Parts Stores', 'Tire & Battery Centers', 'Car Dealerships (New/Used)', 'Motorcycle & ATV Dealers', 'Marine & Boating Supply Shops'] },
    { value: 'Garden, Hardware & Building Supply', label: 'Garden, Hardware & Building Supply', subcategories: ['Hardware Stores', 'Garden Centers & Nurseries', 'Building Material Retailers', 'Paint & Wallpaper Stores', 'Lawn Mower & Outdoor Power Equipment Shops'] },
    { value: 'Pet Supplies & Animals', label: 'Pet Supplies & Animals', subcategories: ['Pet Supply Stores', 'Aquarium & Fish Shops', 'Pet Boutiques', 'Feed & Farm Supply Stores', 'Avian & Small Animal Specialty Shops'] },
    { value: 'Jewelry, Gifts & Novelties', label: 'Jewelry, Gifts & Novelties', subcategories: ['Fine Jewelry Retailers', 'Gift & Souvenir Shops', 'Duty-Free Shops', 'Greeting Card Shops', 'Party Supply Stores'] },
    { value: 'Department, Discount & Variety', label: 'Department, Discount & Variety', subcategories: ['Traditional Department Stores', 'Discount Department Stores', 'Dollar & Variety Stores', 'Warehouse Clubs', 'Liquidators & Overstock Outlets'] },
  ] },
  { value: 'wholesale', label: 'Wholesale', businessType: 'wholesaler', marketTier: 'wholesale', categories: [
    { value: 'Bulk Food & Ingredient Distribution', label: 'Bulk Food & Ingredient Distribution', subcategories: ['Grains & Commodity Wholesalers', 'Flour & Bakery Ingredient Suppliers', 'Sugar & Sweetener Distributors', 'Edible Oils Wholesalers', 'Spices & Seasoning Distributors'] },
    { value: 'Fresh Produce & Perishables Wholesaling', label: 'Fresh Produce & Perishables Wholesaling', subcategories: ['Fruit & Vegetable Wholesalers', 'Meat & Poultry Distributors', 'Seafood Wholesalers', 'Dairy Product Distributors', 'Frozen Food Wholesalers'] },
    { value: 'Beverage Wholesaling', label: 'Beverage Wholesaling', subcategories: ['Soft Drink & Water Distributors', 'Beer & Ale Wholesalers', 'Wine & Spirits Distributors', 'Coffee Bean Wholesalers', 'Tea Brokers & Wholesalers'] },
    { value: 'Apparel & Textile Wholesaling', label: 'Apparel & Textile Wholesaling', subcategories: ['Bulk Apparel Distributors', 'Fabric & Textile Mills Wholesalers', 'Footwear Wholesalers', 'Yarn & Thread Wholesalers', 'Uniform & Workwear Suppliers'] },
    { value: 'Industrial Machinery & Equipment Wholesaling', label: 'Industrial Machinery & Equipment Wholesaling', subcategories: ['Manufacturing Machinery Distributors', 'Construction Equipment Wholesalers', 'Agricultural Equipment Distributors', 'Material Handling Equipment Suppliers', 'Mining Machinery Distributors'] },
    { value: 'Commercial & Office Equipment', label: 'Commercial & Office Equipment', subcategories: ['Office Furniture Wholesalers', 'Commercial Printer Distributors', 'POS System Wholesalers', 'ATM & Banking Equipment Distributors', 'Store Fixture & Display Suppliers'] },
    { value: 'Electrical & Electronic Component Wholesaling', label: 'Electrical & Electronic Component Wholesaling', subcategories: ['Semiconductor Distributors', 'Wiring & Cable Wholesalers', 'Electronic Component Suppliers', 'Industrial Automation Wholesalers', 'Telecommunications Equipment Wholesalers'] },
    { value: 'Building Materials & Construction Wholesale', label: 'Building Materials & Construction Wholesale', subcategories: ['Lumber & Wood Product Wholesalers', 'Cement & Concrete Distributors', 'Roofing & Siding Suppliers', 'Insulation Material Wholesalers', 'Glass & Glazing Material Suppliers'] },
    { value: 'Plumbing, Heating & HVAC Wholesaling', label: 'Plumbing, Heating & HVAC Wholesaling', subcategories: ['Plumbing Fixture Wholesalers', 'Pipe & Fitting Distributors', 'HVAC Equipment Wholesalers', 'Boiler & Furnace Suppliers', 'Water Heater Distributors'] },
    { value: 'Hardware & Tool Wholesaling', label: 'Hardware & Tool Wholesaling', subcategories: ['Hand Tool Wholesalers', 'Power Tool Distributors', 'Fastener & Bolt Wholesalers', 'Industrial Lock & Security Suppliers', 'Welding Supply Wholesalers'] },
    { value: 'Chemical & Raw Material Wholesaling', label: 'Chemical & Raw Material Wholesaling', subcategories: ['Industrial Chemical Distributors', 'Plastics & Resins Wholesalers', 'Synthetic Rubber Distributors', 'Agricultural Chemical Suppliers', 'Dyes & Pigments Wholesalers'] },
    { value: 'Medical, Dental & Biotech Wholesaling', label: 'Medical, Dental & Biotech Wholesaling', subcategories: ['Pharmaceutical Wholesalers', 'Medical Device Distributors', 'Dental Supply Wholesalers', 'Surgical Instrument Suppliers', 'Laboratory Equipment Wholesalers'] },
    { value: 'Janitorial, Paper & Packaging Wholesale', label: 'Janitorial, Paper & Packaging Wholesale', subcategories: ['Janitorial Supply Wholesalers', 'Industrial Paper Product Distributors', 'Packaging Material Suppliers', 'Cardboard Box Wholesalers', 'Commercial Cleaning Chemical Suppliers'] },
    { value: 'Automotive Parts & Supplies Wholesale', label: 'Automotive Parts & Supplies Wholesale', subcategories: ['OEM Auto Parts Wholesalers', 'Aftermarket Parts Distributors', 'Commercial Tire Wholesalers', 'Automotive Lubricant Suppliers', 'Body Shop Supply Wholesalers'] },
    { value: 'Scrap, Waste & Recyclable Materials Wholesale', label: 'Scrap, Waste & Recyclable Materials Wholesale', subcategories: ['Scrap Metal Wholesalers', 'Waste Paper Recyclers', 'Plastic Scrap Distributors', 'Electronic Waste Recyclers', 'Textile Waste Wholesalers'] },
  ] },
  { value: 'manufacturing', label: 'Manufacturing', businessType: 'manufacturer', marketTier: 'manufacturing', categories: [
    { value: 'Packaged Food Production', label: 'Packaged Food Production', subcategories: ['Canned & Preserved Food Manufacturing', 'Dehydrated & Dried Food Plants', 'Frozen Food Processing Plants', 'Ready-to-Eat Meal Manufacturers', 'Snack Food & Chip Factories'] },
    { value: 'Grain & Oilseed Milling', label: 'Grain & Oilseed Milling', subcategories: ['Flour Milling Plants', 'Rice Milling Facilities', 'Malt Manufacturing Plants', 'Wet Corn Milling', 'Fats & Oils Refining Factories'] },
    { value: 'Dairy Product Manufacturing', label: 'Dairy Product Manufacturing', subcategories: ['Fluid Milk Pasteurization Plants', 'Cheese Manufacturing Facilities', 'Butter & Ice Cream Factories', 'Yogurt & Fermented Dairy Plants', 'Dry & Condensed Milk Production'] },
    { value: 'Textile Mills & Spinning', label: 'Textile Mills & Spinning', subcategories: ['Yarn Spinning Mills', 'Fabric Weaving Mills', 'Knit Fabric Mills', 'Textile Dyeing & Finishing Plants', 'Carpet & Rug Mills'] },
    { value: 'Apparel & Garment Manufacturing', label: 'Apparel & Garment Manufacturing', subcategories: ['Cut & Sew Apparel Factories', 'Hosiery & Sock Mills', 'Apparel Accessories Manufacturing', 'Leather & Fur Apparel Plants', 'Uniform & Workwear Factories'] },
    { value: 'Meat & Poultry Processing', label: 'Meat & Poultry Processing', subcategories: ['Slaughterhouses & Meat Packing Plants', 'Poultry Processing Facilities', 'Sausage & Processed Meat Plants', 'Rendering Processing Facilities', 'Seafood Processing & Canning'] },
    { value: 'Beverage Manufacturing', label: 'Beverage Manufacturing', subcategories: ['Soft Drink & Carbonated Water Bottling', 'Breweries & Ale Production', 'Distilleries', 'Wineries', 'Juice Concentrating & Bottling'] },
    { value: 'Wood Product Manufacturing', label: 'Wood Product Manufacturing', subcategories: ['Sawmills & Planing Mills', 'Plywood & Veneer Mills', 'Truss & Structural Wood Component Plants', 'Wood Container & Pallet Factories', 'Prefabricated Wood Building Manufacturing'] },
    { value: 'Paper, Pulp & Cardboard Manufacturing', label: 'Paper, Pulp & Cardboard Manufacturing', subcategories: ['Pulp Mills', 'Paper & Paperboard Mills', 'Corrugated Box Manufacturing Plants', 'Sanitary Paper Product Factories', 'Stationery & Envelope Manufacturers'] },
    { value: 'Printing & Media Publishing Manufacturing', label: 'Printing & Media Publishing Manufacturing', subcategories: ['Commercial Lithographic Printing', 'Digital & Flexographic Printing Plants', 'Book Printing & Binding Facilities', 'Screen Printing Factories', 'Blank Media Manufacturing'] },
    { value: 'Petroleum & Coal Product Refining', label: 'Petroleum & Coal Product Refining', subcategories: ['Petroleum Refineries', 'Asphalt Paving Mixture Plants', 'Asphalt Shingle Manufacturing', 'Petroleum Lubricant Oil Plants', 'Coal Product Manufacturing'] },
    { value: 'Chemical & Compound Manufacturing', label: 'Chemical & Compound Manufacturing', subcategories: ['Industrial Gas Manufacturing', 'Inorganic Chemical Production', 'Synthetic Organic Chemical Plants', 'Plastic Resin & Synthetic Fiber Plants', 'Fertilizer & Agricultural Chemical Manufacturing'] },
    { value: 'Pharmaceutical & Medicine Manufacturing', label: 'Pharmaceutical & Medicine Manufacturing', subcategories: ['Medicinal & Botanical Manufacturing', 'Pharmaceutical Pill & Capsule Plants', 'In-Vitro Diagnostic Substance Makers', 'Biologic Product (except Diagnostic) Labs', 'Vaccine Manufacturing Plants'] },
    { value: 'Plastics Product Fabrication', label: 'Plastics Product Fabrication', subcategories: ['Plastics Pipe & Pipe Fitting Plants', 'Plastics Profile Shape Extruders', 'Laminated Plastics Plate & Sheet Production', 'Polystyrene Foam Product Molding', 'Plastics Bottle Manufacturing'] },
    { value: 'Rubber Product Manufacturing', label: 'Rubber Product Manufacturing', subcategories: ['Tire Manufacturing Plants', 'Tire Retreading Facilities', 'Rubber Hose & Belting Factories', 'Molded or Extruded Rubber Goods', 'Rubber Seal & Gasket Production'] },
    { value: 'Primary Metal Manufacturing', label: 'Primary Metal Manufacturing', subcategories: ['Iron & Steel Mills', 'Steel Pipe & Tube Manufacturing', 'Aluminum Smelting & Refining', 'Nonferrous Metal Rolling & Drawing', 'Foundries (Iron, Steel, Aluminum)'] },
    { value: 'Fabricated Metal Product Manufacturing', label: 'Fabricated Metal Product Manufacturing', subcategories: ['Cutlery & Hand Tool Manufacturing', 'Structural Metal Fabrication Shops', 'Metal Tank & Vessel Manufacturers', 'Hardware & Fastener Production Plants', 'Spring & Wire Product Manufacturing'] },
    { value: 'Machinery & Industrial Engine Manufacturing', label: 'Machinery & Industrial Engine Manufacturing', subcategories: ['Agricultural Machinery Production', 'Construction Equipment Factories', 'Mining Machinery Plants', 'Industrial Gas Turbine & Engine Plants', 'Material Handling Equipment Factories'] },
    { value: 'Computer, Electronic & Semiconductor Manufacturing', label: 'Computer, Electronic & Semiconductor Manufacturing', subcategories: ['Computer & Peripheral Manufacturing', 'Communications Equipment Plants', 'Audio & Video Equipment Factories', 'Semiconductor & Microchip Fabrication', 'Electronic Component Manufacturing'] },
    { value: 'Electrical Equipment & Appliance Manufacturing', label: 'Electrical Equipment & Appliance Manufacturing', subcategories: ['Electric Lamp & Bulb Factories', 'Household Cooking Appliance Plants', 'Household Refrigerator & Laundry Machine Factories', 'Electrical Transformer Production', 'Switchgear & Switchboard Apparatus Manufacturing'] },
  ] },
]

export const STAFF_ROLES = [
  { value: 'developer_coordinator', label: 'State Coordinator', creators: ['super_admin'] },
  { value: 'affiliate', label: 'Affiliate', creators: ['super_admin'] },
  { value: 'property_admin', label: 'Property Admin', creators: ['super_admin'] },
  { value: 'deal_initiator', label: 'Deal Initiator', creators: ['super_admin'] },
  { value: 'auditor', label: 'Auditor', creators: ['super_admin'] },
  { value: 'support', label: 'Support', creators: ['super_admin'] },
  { value: 'business_owner', label: 'Business Owner', creators: ['super_admin', 'developer_coordinator'] },
  { value: 'manager', label: 'Manager', creators: ['super_admin', 'developer_coordinator'] },
  { value: 'stock_manager', label: 'Stock Manager', creators: ['super_admin', 'developer_coordinator'] },
  { value: 'delivery', label: 'Delivery', creators: ['super_admin', 'developer_coordinator'] },
]

export function getCategories(sector) {
  return BUSINESS_CLASSIFICATION.find((item) => item.value === sector)?.categories || []
}

export function getSubcategories(sector, category) {
  return getCategories(sector).find((item) => item.value === category)?.subcategories || []
}

export function getClassificationByBusinessType(businessType) {
  return BUSINESS_CLASSIFICATION.find((item) => item.businessType === businessType) || null
}

export function getClassificationByMarketTier(marketTier) {
  return BUSINESS_CLASSIFICATION.find((item) => item.marketTier === marketTier) || null
}
