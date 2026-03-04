// ========================================
// SWAT AGRO CHEMICALS - PRODUCT DATABASE
// Updated from official product list
// ========================================

const productDatabase = {
    insecticides: [
        {
                "id": 1,
                "name": "Combipro",
                "technical": "Imidacloprid 23.3% + Tebuconazole 1.3% (24.6%) SC",
                "formulation": "SC",
                "packSize": "300 ml",
                "packPerCarton": "24",
                "category": "insecticides",
                "image": "images/Insecticide/combipro-430x344.jpg",
                "description": "Active ingredient: Imidacloprid 23.3% + Tebuconazole 1.3% (24.6%) SC. Pack: 300 ml.",
                "crops": [
                        "For all seed treatment"
                ],
                "pests": [
                        "Provide protection from both Insects and Fungal problems"
                ],
                "application": "Seed Treatment: Mix 300 ml product in 300 ml water, coat seeds uniformly and dry before sowing",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "Seed treatment: 300 ml per 300 ml water",
                "price": "",
                "badge": "Seed Treatment"
        },
        {
                "id": 2,
                "name": "Lufox",
                "technical": "Lambda-cyhalothrin 10% + Lufenuron 10% SC",
                "formulation": "SC",
                "packSize": "100 ml",
                "packPerCarton": "24",
                "category": "insecticides",
                "image": "images/Insecticide/lufox-430x344.jpg",
                "description": "Active ingredient: Lambda-cyhalothrin 10% + Lufenuron 10% SC. Pack: 100 ml.",
                "crops": [
                        "Cotton",
                        "Rice",
                        "Wheat",
                        "Vegetables"
                ],
                "pests": [
                        "Bollworms",
                        "Armyworms",
                        "Leaf worms",
                        "Spodoptera",
                        "Jassids",
                        "Whitefly"
                ],
                "application": "Foliar spray: 150 ml per acre in 100 L water",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "150 ml/acre in 100 L water",
                "price": "",
                "badge": "Recommended"
        },
        {
                "id": 3,
                "name": "Ally",
                "technical": "Cypermethrin EC",
                "formulation": "EC",
                "packSize": "250 ml, 1 Liter",
                "packPerCarton": "24 (250ml) / 12 (1L)",
                "category": "insecticides",
                "image": "images/Insecticide/Ally-430x344.jpg",
                "description": "Active ingredient: Cypermethrin EC. Pack: 250 ml, 1 Liter.",
                "crops": [
                        "Cotton",
                        "Vegetables",
                        "Fruits",
                        "Rice",
                        "Wheat"
                ],
                "pests": [
                        "Bollworms",
                        "Aphids",
                        "Jassids",
                        "Thrips",
                        "Whitefly",
                        "Armyworms"
                ],
                "application": "Foliar spray: 250 ml per acre in 100 L water",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "250 ml/acre in 100 L water",
                "price": "",
                "badge": ""
        },
        {
                "id": 4,
                "name": "Revenant",
                "technical": "Abamectin 2% + Methoxyfenozide 8% SC",
                "formulation": "SC",
                "packSize": "300 ml",
                "packPerCarton": "24",
                "category": "insecticides",
                "image": "images/Insecticide/revenant-430x344.jpg",
                "description": "Active ingredient: Abamectin 2% + Methoxyfenozide 8% SC. Pack: 300 ml.",
                "crops": [
                        "Vegetables",
                        "Fruits",
                        "Cotton"
                ],
                "pests": [
                        "Spidermites",
                        "Thrips",
                        "Leaf rollers",
                        "Caterpillars",
                        "Bollworms"
                ],
                "application": "Foliar spray: 200 ml per acre in 100 L water; ensure thorough coverage including leaf undersides",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "200 ml/acre in 100 L water",
                "price": "",
                "badge": ""
        },
        {
                "id": 5,
                "name": "Bispiro",
                "technical": "Bifenthrin 4% + Spirotetramat 20% SC",
                "formulation": "SC",
                "packSize": "300 ml",
                "packPerCarton": "24",
                "category": "insecticides",
                "image": "images/Insecticide/bispiro-430x344.jpg",
                "description": "Active ingredient: Bifenthrin 4% + Spirotetramat 20% SC. Pack: 300 ml.",
                "crops": [
                        "Vegetables",
                        "Fruits",
                        "Cotton",
                        "Citrus"
                ],
                "pests": [
                        "Whitefly",
                        "Jassids",
                        "Aphids",
                        "Spidermites",
                        "Scales",
                        "Mealybugs"
                ],
                "application": "Foliar spray: 200 ml per acre in 100 L water",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "200 ml/acre in 100 L water",
                "price": "",
                "badge": "Advanced"
        },
        {
                "id": 6,
                "name": "Magicate",
                "technical": "Nitempyram 20% + Pymetrozine 60% (WG/SC)",
                "formulation": "(WG/SC)",
                "packSize": "60 GM, 120 ml",
                "packPerCarton": "40 (60GM) / 24 (120ml)",
                "category": "insecticides",
                "image": "images/Insecticide/magicate-430x344.jpg",
                "description": "Active ingredient: Nitempyram 20% + Pymetrozine 60% (WG/SC). Pack: 60 GM, 120 ml.",
                "crops": [
                        "Cotton",
                        "Vegetables",
                        "Rice",
                        "Wheat"
                ],
                "pests": [
                        "Whitefly",
                        "Jassids",
                        "Aphids",
                        "Planthoppers",
                        "Thrips"
                ],
                "application": "WG (60GM): 30 g per acre in 100 L water | SC (120ml): 150 ml per acre in 100 L water",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "WG: 30 g/acre | SC: 150 ml/acre \u2014 both in 100 L water",
                "price": "",
                "badge": "Best Seller"
        },
        {
                "id": 7,
                "name": "Bazuka",
                "technical": "Flonicamid 7.5% + Pyriproxyfen 7.5% SE",
                "formulation": "SE",
                "packSize": "250 ml",
                "packPerCarton": "24",
                "category": "insecticides",
                "image": "images/Insecticide/bazuka-430x344.jpg",
                "description": "Active ingredient: Flonicamid 7.5% + Pyriproxyfen 7.5% SE. Pack: 250 ml.",
                "crops": [
                        "Vegetables",
                        "Fruits",
                        "Cotton"
                ],
                "pests": [
                        "Aphids",
                        "Whitefly",
                        "Jassids",
                        "Scales",
                        "Mites"
                ],
                "application": "Foliar spray: 200 ml per acre in 100 L water",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "200 ml/acre in 100 L water",
                "price": "",
                "badge": "Top Rated"
        },
        {
                "id": 8,
                "name": "Conquer",
                "technical": "Chlorantraniliprole 10% + Chlorfenapyr 10% SC",
                "formulation": "SC",
                "packSize": "100 ml",
                "packPerCarton": "24",
                "category": "insecticides",
                "image": "images/Insecticide/conquer-430x344.jpg",
                "description": "Active ingredient: Chlorantraniliprole 10% + Chlorfenapyr 10% SC. Pack: 100 ml.",
                "crops": [
                        "Vegetables",
                        "Cotton",
                        "Fruits",
                        "Maize"
                ],
                "pests": [
                        "Bollworms",
                        "Armyworms",
                        "Whitefly",
                        "Jassids",
                        "Spidermites"
                ],
                "application": "Foliar spray: 150 ml per acre in 100 L water",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "150 ml/acre in 100 L water",
                "price": "",
                "badge": "Potent"
        },
        {
                "id": 9,
                "name": "Chloral",
                "technical": "Chlorpyrifos 40% EC",
                "formulation": "EC",
                "packSize": "250 ml, 1 Liter",
                "packPerCarton": "24 (250ml) / 12 (1L)",
                "category": "insecticides",
                "image": "images/Insecticide/chloral-430x344.jpg",
                "description": "Active ingredient: Chlorpyrifos 40% EC. Pack: 250 ml, 1 Liter.",
                "crops": [
                        "Rice",
                        "Wheat",
                        "Vegetables",
                        "Cotton",
                        "Maize"
                ],
                "pests": [
                        "Bollworms",
                        "Stem borers",
                        "Armyworms",
                        "Grasshoppers",
                        "Cutworms"
                ],
                "application": "Foliar spray: 500 ml per acre in 100 L water ",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "500 ml/acre in 100 L water (foliar) ",
                "price": "",
                "badge": "Trusted"
        },
        {
                "id": 10,
                "name": "Curiosity",
                "technical": "Chlorfenapyr 360 g/L SC",
                "formulation": "SC",
                "packSize": "100 ml, 200 ml, 500 ml",
                "packPerCarton": "24/24/20",
                "category": "insecticides",
                "image": "images/Insecticide/curiosity-430x344.jpg",
                "description": "Active ingredient: Chlorfenapyr 360 g/L SC. Pack: 100 ml, 200 ml, 500 ml.",
                "crops": [
                        "Vegetables",
                        "Cotton",
                        "Fruits"
                ],
                "pests": [
                        "Whitefly",
                        "Spidermites",
                        "Thrips",
                        "Scales",
                        "Mealybugs",
                        "Armyworms"
                ],
                "application": "Foliar spray: 200 ml per acre in 100 L water",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "200 ml/acre in 100 L water",
                "price": "",
                "badge": ""
        },
        {
                "id": 11,
                "name": "Custodian",
                "technical": "Bifenthrin 10% EC",
                "formulation": "EC",
                "packSize": "500 ml, 1 Liter",
                "packPerCarton": "20 (500ml) / 12 (1L)",
                "category": "insecticides",
                "image": "images/Insecticide/custodian-430x344.jpg",
                "description": "Active ingredient: Bifenthrin 10% EC. Pack: 500 ml, 1 Liter.",
                "crops": [
                        "Cotton",
                        "Vegetables",
                        "Fruits",
                        "Sugarcane",
                        "Maize"
                ],
                "pests": [
                        "Bollworms",
                        "Jassids",
                        "Aphids",
                        "Thrips",
                        "Whitefly",
                        "Spidermites"
                ],
                "application": "Foliar spray: 200 ml per acre in 100 L water",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "200 ml/acre in 100 L water",
                "price": "",
                "badge": ""
        },
        {
                "id": 13,
                "name": "Fixor Super SC",
                "technical": "Fipronil 5% SC",
                "formulation": "SC",
                "packSize": "480 ml",
                "packPerCarton": "20",
                "category": "insecticides",
                "image": "images/Insecticide/fixor-super-430x344.jpg",
                "description": "Active ingredient: Fipronil 5% SC. Pack: 480 ml.",
                "crops": [
                        "Rice",
                        "Wheat",
                        "Vegetables",
                        "Sugarcane"
                ],
                "pests": [
                        "Stem borers",
                        "Leaf folders",
                        "Gall midges",
                        "Army worms",
                        "Brown planthoppers"
                ],
                "application": "Foliar spray: 240 ml per acre in 100 L water",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "240 ml/acre in 100 L water",
                "price": "",
                "badge": ""
        },
        {
                "id": 14,
                "name": "Ozone",
                "technical": "Abamectin 4% + Etoxazole 16% SC",
                "formulation": "SC",
                "packSize": "500 ml, 1 Liter",
                "packPerCarton": "20 (500ml) / 12 (1L)",
                "category": "insecticides",
                "image": "images/Insecticide/ozone-430x344.jpg",
                "description": "Active ingredient: Abamectin 4% + Etoxazole 16% SC. Pack: 500 ml, 1 Liter.",
                "crops": [
                        "Vegetables",
                        "Fruits",
                        "Cotton",
                        "Ornamentals"
                ],
                "pests": [
                        "Spidermites (all stages)",
                        "Two-spotted mites",
                        "Red mites",
                        "Russet mites"
                ],
                "application": "Foliar spray: 200 ml per acre in 100 L water; cover leaf undersides thoroughly",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "200 ml/acre in 100 L water",
                "price": "",
                "badge": ""
        },
        {
                "id": 15,
                "name": "Profen",
                "technical": "Pyriproxyfen 10.8% EC",
                "formulation": "EC",
                "packSize": "500 ml",
                "packPerCarton": "20",
                "category": "insecticides",
                "image": "images/Insecticide/profen-430x344.jpg",
                "description": "Active ingredient: Pyriproxyfen 10.8% EC. Pack: 500 ml.",
                "crops": [
                        "Cotton",
                        "Vegetables",
                        "Fruits",
                        "Citrus"
                ],
                "pests": [
                        "Whitefly",
                        "Jassids",
                        "Scales",
                        "Mealybugs",
                        "Thrips"
                ],
                "application": "Foliar spray: 200 ml per acre in 100 L water",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "200 ml/acre in 100 L water",
                "price": "",
                "badge": "Broad-spectrum"
        },
        {
                "id": 16,
                "name": "Synkill",
                "technical": "Chlorantraniliprole 5% + Lufenuron 5% SC",
                "formulation": "SC",
                "packSize": "200 ml",
                "packPerCarton": "24",
                "category": "insecticides",
                "image": "images/Insecticide/synkill-430x344.jpg",
                "description": "Active ingredient: Chlorantraniliprole 5% + Lufenuron 5% SC. Pack: 200 ml.",
                "crops": [
                        "Cotton",
                        "Vegetables",
                        "Fruits",
                        "Maize"
                ],
                "pests": [
                        "Bollworms",
                        "Armyworms",
                        "Spodoptera",
                        "Caterpillars",
                        "Leaf rollers"
                ],
                "application": "Foliar spray: 150 ml per acre in 100 L water",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "150 ml/acre in 100 L water",
                "price": "",
                "badge": "Concentrated"
        },
        {
                "id": 19,
                "name": "Emento",
                "technical": "Emamectin Benzoate 1.9% EC",
                "formulation": "EC",
                "packSize": "200 ml, 400 ml, 1 Liter",
                "packPerCarton": "24/20/12",
                "category": "insecticides",
                "image": "images/Insecticide/emento-430x344.jpg",
                "description": "Active ingredient: Emamectin Benzoate 1.9% EC. Pack: 200 ml, 400 ml, 1 Liter.",
                "crops": [
                        "Cotton",
                        "Vegetables",
                        "Fruits",
                        "Maize"
                ],
                "pests": [
                        "Bollworms",
                        "Armyworms",
                        "Spodoptera",
                        "Caterpillars",
                        "Thrips",
                        "Leaf miners"
                ],
                "application": "Foliar spray: 100 ml per acre in 100 L water",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "100 ml/acre in 100 L water",
                "price": "",
                "badge": ""
        },
        {
                "id": 20,
                "name": "Legacy",
                "technical": "Chlorfenapyr 10% + Tolfenpyrad 10% SC",
                "formulation": "SC",
                "packSize": "300 ml",
                "packPerCarton": "24",
                "category": "insecticides",
                "image": "images/Insecticide/Legacy-430x344.jpg",
                "description": "Active ingredient: Chlorfenapyr 10% + Tolfenpyrad 10% SC. Pack: 300 ml.",
                "crops": [
                        "Cotton",
                        "Vegetables",
                        "Fruits"
                ],
                "pests": [
                        "Spidermites",
                        "Whitefly",
                        "Thrips",
                        "Armyworms",
                        "Jassids",
                        "Mealybugs"
                ],
                "application": "Foliar spray: 150 ml per acre in 100 L water",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "150 ml/acre in 100 L water",
                "price": "",
                "badge": "Advanced Technology"
        },
        {
                "id": 21,
                "name": "Lambada",
                "technical": "Lambda-cyhalothrin 2.5% EC",
                "formulation": "EC",
                "packSize": "250 ml, 1 Liter",
                "packPerCarton": "24 (250ml) / 12 (1L)",
                "category": "insecticides",
                "image": "images/Insecticide/Lambada-430x344.jpg",
                "description": "Active ingredient: Lambda-cyhalothrin 2.5% EC. Pack: 250 ml, 1 Liter.",
                "crops": [
                        "Cotton",
                        "Wheat",
                        "Vegetables",
                        "Maize"
                ],
                "pests": [
                        "Bollworms",
                        "Aphids",
                        "Jassids",
                        "Thrips",
                        "Armyworms",
                        "Loopers"
                ],
                "application": "Foliar spray: 200 ml per acre in 100 L water",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "200 ml/acre in 100 L water",
                "price": "",
                "badge": "Fast Acting"
        },
        {
                "id": 12,
                "name": "Fixor",
                "technical": "Fipronil GR (Granules)",
                "formulation": "(Granules)",
                "packSize": "8 kg",
                "packPerCarton": "2",
                "category": "insecticides",
                "image": "images/Insecticide/fixor-430x344.jpg",
                "description": "Active ingredient: Fipronil GR (Granules). Pack: 8 kg.",
                "crops": [
                        "Rice",
                        "Wheat",
                        "Sugarcane",
                        "Maize",
                        "Vegetables"
                ],
                "pests": [
                        "Stem borers",
                        "Root grubs",
                        "White ants",
                        "Termites",
                        "Soil insects"
                ],
                "application": "Soil broadcast: 4 kg per acre; incorporate into soil at sowing or transplanting",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "4 kg/acre (soil broadcast)",
                "price": "",
                "badge": "Effective"
        },
        {
                "id": 17,
                "name": "Top Gun",
                "technical": "Chlorantraniliprole 0.4% + Clothianidin 1.2% G",
                "formulation": "G",
                "packSize": "4 kg",
                "packPerCarton": "4",
                "category": "insecticides",
                "image": "images/Insecticide/top-gun-430x344.jpg",
                "description": "Active ingredient: Chlorantraniliprole 0.4% + Clothianidin 1.2% G. Pack: 4 kg.",
                "crops": [
                        "Rice",
                        "Sugarcane",
                        "Vegetables",
                        "Maize"
                ],
                "pests": [
                        "Stem borers",
                        "Brown planthoppers",
                        "White-backed planthoppers",
                        "Root insects"
                ],
                "application": "Soil/seedling box broadcast: 2 kg per acre before or at transplanting",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "2 kg/acre (soil broadcast)",
                "price": "",
                "badge": "Neonicotinoid"
        },
        {
                "id": 18,
                "name": "Monarca",
                "technical": "Monomehypo GR (Organophosphate Granule)",
                "formulation": "Granule)",
                "packSize": "7 kg",
                "packPerCarton": "2",
                "category": "insecticides",
                "image": "images/Insecticide/monarca-430x344.jpg",
                "description": "Active ingredient: Monomehypo GR (Organophosphate Granule). Pack: 7 kg.",
                "crops": [
                        "Rice",
                        "Sugarcane",
                        "Wheat",
                        "Maize"
                ],
                "pests": [
                        "Stem borers",
                        "Leaf folders",
                        "Gall midges",
                        "Soil insects"
                ],
                "application": "Broadcast in standing water: 3.5 kg per acre in flooded rice field",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "3.5 kg/acre (broadcast in standing water)",
                "price": "",
                "badge": "Bio-pesticide"
        }
],

    fungicides: [
        {
                "id": 101,
                "name": "Castra",
                "technical": "Boscalid 20% + Kresoxim-methyl 10% SC",
                "formulation": "SC",
                "packSize": "100 ml",
                "packPerCarton": "24",
                "category": "fungicides",
                "image": "images/Fungicide/castra-430x344.jpg",
                "description": "Active ingredient: Boscalid 20% + Kresoxim-methyl 10% SC. Pack: 100 ml.",
                "crops": [
                        "Wheat",
                        "Vegetables",
                        "Fruits",
                        "Grapes",
                        "Potatoes"
                ],
                "pests": [
                        "Powdery Mildew",
                        "Rust",
                        "Botrytis",
                        "Early Blight",
                        "Alternaria"
                ],
                "application": "Foliar spray: 100 ml per acre in 100 L water",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "100 ml/acre in 100 L water",
                "price": "",
                "badge": "Best Seller"
        },
        {
                "id": 102,
                "name": "AquaSorb",
                "technical": "Sulfur 80% WG",
                "formulation": "WG",
                "packSize": "1 Kg, 10 Kg, 25 kg",
                "packPerCarton": "12 / 1 / 1",
                "category": "fungicides",
                "image": "images/Fungicide/aquasorb-430x344.jpg",
                "description": "Active ingredient: Sulfur 80% WG. Pack: 1 Kg, 10 Kg, 25 kg.",
                "crops": [
                        "Wheat",
                        "Vegetables",
                        "Fruits",
                        "Grapes",
                        "Citrus"
                ],
                "pests": [
                        "Powdery Mildew",
                        "Rust",
                        "Scab"
                ],
                "application": "Foliar spray: 1 kg per acre in 100 L water",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "1 kg/acre in 100 L water",
                "price": "",
                "badge": "Protective"
        },
        {
                "id": 103,
                "name": "Duo-Blast",
                "technical": "Benalaxyl-M 40% + Mancozeb 65% WP",
                "formulation": "WP",
                "packSize": "250 gm",
                "packPerCarton": "30",
                "category": "fungicides",
                "image": "images/Fungicide/Duo-Blast-430x344.jpg",
                "description": "Active ingredient: Benalaxyl-M 40% + Mancozeb 65% WP. Pack: 250 gm.",
                "crops": [
                        "Potato",
                        "Tomato",
                        "Vegetables",
                        "Grapes",
                        "Cucurbits"
                ],
                "pests": [
                        "Downy Mildew",
                        "Late Blight",
                        "Damping off",
                        "Phytophthora"
                ],
                "application": "Foliar spray: 250 g per acre in 100 L water",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "250 g/acre in 100 L water",
                "price": "",
                "badge": "Combination"
        },
        {
                "id": 104,
                "name": "Evole",
                "technical": "Azoxystrobin 60 g/L + Chlorothalonil 500 g/L SC",
                "formulation": "SC",
                "packSize": "250 ml, 1 Liter",
                "packPerCarton": "24 (250ml) / 12 (1L)",
                "category": "fungicides",
                "image": "images/Fungicide/evole-430x344.jpg",
                "description": "Active ingredient: Azoxystrobin 60 g/L + Chlorothalonil 500 g/L SC. Pack: 250 ml, 1 Liter.",
                "crops": [
                        "Wheat",
                        "Vegetables",
                        "Fruits",
                        "Potatoes",
                        "Rice"
                ],
                "pests": [
                        "Powdery Mildew",
                        "Rust",
                        "Leaf Blight",
                        "Early Blight",
                        "Alternaria"
                ],
                "application": "Foliar spray: 200 ml per acre in 100 L water",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "200 ml/acre in 100 L water",
                "price": "",
                "badge": "Systemic"
        },
        {
                "id": 105,
                "name": "Eminent XL",
                "technical": "Azoxystrobin 10% + Tetraconazole 8% SC",
                "formulation": "SC",
                "packSize": "200 ml, 400 ml",
                "packPerCarton": "24 (200ml) / 20 (400ml)",
                "category": "fungicides",
                "image": "images/Fungicide/eminent-xl-430x344.jpg",
                "description": "Active ingredient: Azoxystrobin 10% + Tetraconazole 8% SC. Pack: 200 ml, 400 ml.",
                "crops": [
                        "Wheat",
                        "Vegetables",
                        "Fruits",
                        "Rice",
                        "Cotton"
                ],
                "pests": [
                        "Powdery Mildew",
                        "Rust",
                        "Leaf Spot",
                        "Scab",
                        "Botrytis",
                        "Alternaria"
                ],
                "application": "Foliar spray: 150 ml per acre in 100 L water",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "150 ml/acre in 100 L water",
                "price": "",
                "badge": "Premium"
        },
        {
                "id": 106,
                "name": "Metrabin",
                "technical": "Metiram 55% + Pyraclostrobin 5% WG",
                "formulation": "WG",
                "packSize": "300 gm, 600 gm",
                "packPerCarton": "24 / 24",
                "category": "fungicides",
                "image": "images/Fungicide/metrabin-430x344.jpg",
                "description": "Active ingredient: Metiram 55% + Pyraclostrobin 5% WG. Pack: 300 gm, 600 gm.",
                "crops": [
                        "Potato",
                        "Tomato",
                        "Grapes",
                        "Vegetables",
                        "Wheat"
                ],
                "pests": [
                        "Early Blight",
                        "Late Blight",
                        "Downy Mildew",
                        "Botrytis",
                        "Rust"
                ],
                "application": "Foliar spray: 300 g per acre in 100 L water",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "300 g/acre in 100 L water",
                "price": "",
                "badge": "Fungus Controller"
        },
        {
                "id": 107,
                "name": "Vindra",
                "technical": "Cymoxanil 5% + Chlorothalonil 37.5% SC",
                "formulation": "SC",
                "packSize": "250 ml, 500 ml",
                "packPerCarton": "24 (250ml) / 20 (500ml)",
                "category": "fungicides",
                "image": "images/Fungicide/vindra-430x344.jpg",
                "description": "Active ingredient: Cymoxanil 5% + Chlorothalonil 37.5% SC. Pack: 250 ml, 500 ml.",
                "crops": [
                        "Potato",
                        "Tomato",
                        "Cucurbits",
                        "Grapes",
                        "Vegetables"
                ],
                "pests": [
                        "Downy Mildew",
                        "Late Blight",
                        "Phytophthora",
                        "Early Blight"
                ],
                "application": "Foliar spray: 200 ml per acre in 100 L water",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "200 ml/acre in 100 L water",
                "price": "",
                "badge": "Rice Specialist"
        }
],

    weedicides: [
        {
                "id": 201,
                "name": "Encounter",
                "technical": "Acetochlor 25% + Pendimethalin 17% EC",
                "formulation": "EC",
                "packSize": "1 Liter",
                "packPerCarton": "12",
                "category": "weedicides",
                "image": "images/Weedicide/encounter-430x344.jpg",
                "description": "Active ingredient: Acetochlor 25% + Pendimethalin 17% EC. Pack: 1 Liter.",
                "crops": [
                        "Maize",
                        "Sugarcane",
                        "Cotton",
                        "Soybean"
                ],
                "pests": [
                        "Annual grasses",
                        "Broad-leaved weeds"
                ],
                "application": "Pre-emergence soil spray: 500 ml per acre in 100 L water; apply before crop and weed emergence",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "500 ml/acre in 100 L water (pre-emergence only)",
                "price": "",
                "badge": "Non-selective"
        },
        {
                "id": 202,
                "name": "Matilda",
                "technical": "Metolachlor 96% w/v EC",
                "formulation": "EC",
                "packSize": "800 ml",
                "packPerCarton": "12",
                "category": "weedicides",
                "image": "images/Weedicide/matilda-430x344.jpg",
                "description": "Active ingredient: Metolachlor 96% w/v EC. Pack: 800 ml.",
                "crops": [
                        "Maize",
                        "Soybean",
                        "Sorghum",
                        "Cotton",
                        "Peanuts"
                ],
                "pests": [
                        "Annual grasses",
                        "Small-seeded broadleaf weeds"
                ],
                "application": "Pre-emergence soil spray: 400 ml per acre in 100 L water; apply before crop emergence",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "400 ml/acre in 100 L water (pre-emergence only)",
                "price": "",
                "badge": "Systemic"
        },
        {
                "id": 203,
                "name": "Tonale",
                "technical": "Terbuthylazine 375 g/L + Clomazone 40 g/L + Mesotrione 75 g/L SC",
                "formulation": "SC",
                "packSize": "800 ml",
                "packPerCarton": "12",
                "category": "weedicides",
                "image": "images/Weedicide/tonale-430x344.jpg",
                "description": "Active ingredient: Terbuthylazine 375 g/L + Clomazone 40 g/L + Mesotrione 75 g/L SC. Pack: 800 ml.",
                "crops": [
                        "Maize (Corn)",
                        "Sorghum"
                ],
                "pests": [
                        "Annual grasses",
                        "Broadleaf weeds",
                        "Sedges"
                ],
                "application": "Pre or early post-emergence: 400 ml per acre in 100 L water; apply at 2-3 leaf stage of maize",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "400 ml/acre in 100 L water",
                "price": "",
                "badge": "Selective"
        },
        {
                "id": 204,
                "name": "Tri-Ultra",
                "technical": "MCPA-Isooctyl + Florasulam + Mesosulfuron Methyl 25% OD",
                "formulation": "OD",
                "packSize": "400 ml",
                "packPerCarton": "20",
                "category": "weedicides",
                "image": "images/Weedicide/Tri-Ultra-430x344.jpg",
                "description": "Active ingredient: MCPA-Isooctyl + Florasulam + Mesosulfuron Methyl 25% OD. Pack: 400 ml.",
                "crops": [
                        "Wheat",
                        "Barley",
                        "Rye"
                ],
                "pests": [
                        "Broadleaf weeds",
                        "Grassy weeds in wheat"
                ],
                "application": "Post-emergence foliar spray: 200 ml per acre in 100 L water; apply at tillering stage of wheat",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "200 ml/acre in 100 L water (post-emergence at tillering)",
                "price": "",
                "badge": "Broad-spectrum"
        }
],

    fertilizers: [
        {
                "id": 301,
                "name": "Humactiv",
                "technical": "Humic Acid 20% + Potash 6%",
                "formulation": "6%",
                "packSize": "2 Liter",
                "packPerCarton": "6",
                "category": "fertilizers",
                "image": "images/Fertilizer/humactiv-430x344.jpg",
                "description": "Active ingredient: Humic Acid 20% + Potash 6%. Pack: 2 Liter.",
                "crops": [
                        "All Crops"
                ],
                "pests": [
                        "Soil fertility improvement",
                        "Nutrient deficiency",
                        "Poor root development"
                ],
                "application": "Foliar spray: 1 L per acre in 100 L water | Soil drench: 2 L per acre",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "1 L/acre foliar in 100 L water | 2 L/acre soil drench",
                "price": "",
                "badge": "Imported"
        },
        {
                "id": 302,
                "name": "Nourish SOP Powder",
                "technical": "Potassium Sulphate 00:00:50:18S (Powder)",
                "formulation": "(Powder)",
                "packSize": "25 kg",
                "packPerCarton": "1",
                "category": "fertilizers",
                "image": "images/Fertilizer/Nourish-SOP-Powder-430x344.jpg",
                "description": "Active ingredient: Potassium Sulphate 00:00:50:18S (Powder). Pack: 25 kg.",
                "crops": [
                        "Vegetables",
                        "Fruits",
                        "Potato",
                        "All Crops"
                ],
                "pests": [
                        "Potassium deficiency",
                        "Sulfur deficiency"
                ],
                "application": "Soil broadcast: 25 kg per acre | Fertigation: 5 kg per acre dissolved in irrigation water",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "25 kg/acre soil broadcast | 5 kg/acre fertigation",
                "price": "",
                "badge": "High Potassium"
        },
        {
                "id": 303,
                "name": "Nourish SOP Granule",
                "technical": "Potassium Sulphate 00:00:50:18S (Granule)",
                "formulation": "(Granule)",
                "packSize": "25 kg",
                "packPerCarton": "1",
                "category": "fertilizers",
                "image": "images/Fertilizer/nourish-plus-sop-granule-430x344.jpg",
                "description": "Active ingredient: Potassium Sulphate 00:00:50:18S (Granule). Pack: 25 kg.",
                "crops": [
                        "All Crops",
                        "Fruits",
                        "Vegetables",
                        "Cotton"
                ],
                "pests": [
                        "Potassium deficiency",
                        "Sulfur deficiency"
                ],
                "application": "Soil broadcast: 25 kg per acre; incorporate before planting",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "25 kg/acre soil broadcast",
                "price": "",
                "badge": "Premium Grade"
        },
        {
                "id": 304,
                "name": "Sangral Balanced (15-17-28)",
                "technical": "Nitrogen 15% + Phosphorous 17% + Potassium 28% WSF",
                "formulation": "WSF",
                "packSize": "25 kg",
                "packPerCarton": "1",
                "category": "fertilizers",
                "image": "images/Fertilizer/Sangral-15-17-18-430x344.jpg",
                "description": "Active ingredient: Nitrogen 15% + Phosphorous 17% + Potassium 28% WSF. Pack: 25 kg.",
                "crops": [
                        "All Crops"
                ],
                "pests": [
                        "Balanced NPK deficiency"
                ],
                "application": "Foliar spray: 1 kg per acre in 100 L water | Fertigation: 5 kg per acre",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "1 kg/acre foliar in 100 L water | 5 kg/acre fertigation",
                "price": "",
                "badge": "Balanced Formula"
        },
        {
                "id": 305,
                "name": "Sangral Hi K (14-04-42)",
                "technical": "Nitrogen 14% + Phosphorous 4% + Potassium 42% WSF",
                "formulation": "WSF",
                "packSize": "25 kg",
                "packPerCarton": "1",
                "category": "fertilizers",
                "image": "images/Fertilizer/sangral-mix-14-4-42-430x344.jpg",
                "description": "Active ingredient: Nitrogen 14% + Phosphorous 4% + Potassium 42% WSF. Pack: 25 kg.",
                "crops": [
                        "Fruits",
                        "Vegetables",
                        "Cotton",
                        "Potato"
                ],
                "pests": [
                        "Potassium deficiency",
                        "Fruit quality improvement"
                ],
                "application": "Foliar spray: 1 kg per acre in 100 L water | Fertigation: 5 kg per acre",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "1 kg/acre foliar in 100 L water | 5 kg/acre fertigation",
                "price": "",
                "badge": "High Potassium"
        },
        {
                "id": 306,
                "name": "Sangral SOP",
                "technical": "Potassium Sulphate 00:00:51:18S WSF",
                "formulation": "WSF",
                "packSize": "25 kg",
                "packPerCarton": "1",
                "category": "fertilizers",
                "image": "images/Fertilizer/sangral-potassium-sulphate-51-430x344.jpg",
                "description": "Active ingredient: Potassium Sulphate 00:00:51:18S WSF. Pack: 25 kg.",
                "crops": [
                        "All Crops"
                ],
                "pests": [
                        "Potassium and Sulfur deficiency"
                ],
                "application": "Fertigation: 5 kg per acre dissolved in irrigation water | Soil: 25 kg per acre",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "5 kg/acre fertigation | 25 kg/acre soil broadcast",
                "price": "",
                "badge": ""
        },
        {
                "id": 307,
                "name": "Sangral UP (Urea Phosphate)",
                "technical": "Nitrogen 18% + Phosphorous 44% (Urea Phosphate 18-44-0)",
                "formulation": "18-44-0)",
                "packSize": "25 kg",
                "packPerCarton": "1",
                "category": "fertilizers",
                "image": "images/Fertilizer/sangral-urea-phosphate-430x344.jpg",
                "description": "Active ingredient: Nitrogen 18% + Phosphorous 44% (Urea Phosphate 18-44-0). Pack: 25 kg.",
                "crops": [
                        "All Crops",
                        "Rice",
                        "Wheat",
                        "Vegetables"
                ],
                "pests": [
                        "Nitrogen and Phosphorus deficiency"
                ],
                "application": "Foliar spray: 1 kg per acre in 100 L water | Fertigation: 5 kg per acre",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "1 kg/acre foliar in 100 L water | 5 kg/acre fertigation",
                "price": "",
                "badge": "Root Developer"
        },
        {
                "id": 308,
                "name": "Sulfultra",
                "technical": "Sulphur 80% + Nitrogen 8% WG",
                "formulation": "WG",
                "packSize": "10 Kg",
                "packPerCarton": "1",
                "category": "fertilizers",
                "image": "images/Fertilizer/sulfultra-430x344.jpg",
                "description": "Active ingredient: Sulphur 80% + Nitrogen 8% WG. Pack: 10 Kg.",
                "crops": [
                        "All Crops",
                        "Cotton",
                        "Citrus",
                        "Grapes"
                ],
                "pests": [
                        "Sulfur deficiency",
                        "Powdery Mildew prevention",
                        "Nitrogen deficiency"
                ],
                "application": "Foliar spray: 1 kg per acre in 100 L water | Soil broadcast: 5 kg per acre",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "1 kg/acre foliar in 100 L water | 5 kg/acre soil broadcast",
                "price": "",
                "badge": "Multi-purpose"
        },
        {
                "id": 309,
                "name": "Woprovit",
                "technical": "Organic Matter 65% (Granular Organic Fertilizer)",
                "formulation": "Fertilizer)",
                "packSize": "25 kg",
                "packPerCarton": "1",
                "category": "fertilizers",
                "image": "images/Fertilizer/wopro-vit-430x344.jpg",
                "description": "Active ingredient: Organic Matter 65% (Granular Organic Fertilizer). Pack: 25 kg.",
                "crops": [
                        "All Crops"
                ],
                "pests": [
                        "Soil health improvement",
                        "Organic matter deficiency"
                ],
                "application": "Soil broadcast: 100 kg per acre; incorporate into soil before planting",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "100 kg/acre soil broadcast (basal application)",
                "price": "",
                "badge": "Organic"
        }
],

    micronutrients: [
        {
                "id": 401,
                "name": "Algas",
                "technical": "Sea Weed Extract + Free Amino Acids",
                "formulation": "Acids",
                "packSize": "500 ml, 1 Liter",
                "packPerCarton": "20 (500ml) / 12 (1L)",
                "category": "micronutrients",
                "image": "images/Micro Nutrients/algas-430x344.jpg",
                "description": "Active ingredient: Sea Weed Extract + Free Amino Acids. Pack: 500 ml, 1 Liter.",
                "crops": [
                        "All Crops"
                ],
                "pests": [
                        "Growth enhancement",
                        "Stress tolerance",
                        "Nutrient uptake"
                ],
                "application": "Foliar spray: 500 ml per acre in 100 L water",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "500 ml/acre in 100 L water",
                "price": "",
                "badge": "Natural"
        },
        {
                "id": 402,
                "name": "Armonika",
                "technical": "Phosphorous 42.5% + Potassium 54.4% (MKP-type)",
                "formulation": "(MKP-type)",
                "packSize": "200 ml, 500 ml, 1 Liter",
                "packPerCarton": "24/20/12",
                "category": "micronutrients",
                "image": "images/Micro Nutrients/armonika-430x344.jpg",
                "description": "Active ingredient: Phosphorous 42.5% + Potassium 54.4% (MKP-type). Pack: 200 ml, 500 ml, 1 Liter.",
                "crops": [
                        "All Crops"
                ],
                "pests": [
                        "Phosphorus and Potassium deficiency"
                ],
                "application": "Foliar spray: 250 ml per acre in 100 L water",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "250 ml/acre in 100 L water",
                "price": "",
                "badge": "Balanced"
        },
        {
                "id": 403,
                "name": "Basfoliar",
                "technical": "Amino Acid 27.6% (Foliar Fertilizer)",
                "formulation": "Fertilizer)",
                "packSize": "400 ml, 500 ml, 800 ml, 1 Liter",
                "packPerCarton": "20/20/12/12",
                "category": "micronutrients",
                "image": "images/Micro Nutrients/basfoliar-430x344.jpg",
                "description": "Active ingredient: Amino Acid 27.6% (Foliar Fertilizer). Pack: 400 ml, 500 ml, 800 ml, 1 Liter.",
                "crops": [
                        "All Crops"
                ],
                "pests": [
                        "Amino acid deficiency",
                        "Stress conditions"
                ],
                "application": "Foliar spray: 400 ml per acre in 100 L water",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "400 ml/acre in 100 L water",
                "price": "",
                "badge": "Top Seller"
        },
        {
                "id": 404,
                "name": "Borofix",
                "technical": "Boron Solid 20% (Solubor-type WSP)",
                "formulation": "WSP)",
                "packSize": "1 Kg",
                "packPerCarton": "12",
                "category": "micronutrients",
                "image": "images/Micro Nutrients/borofix-430x344.jpg",
                "description": "Active ingredient: Boron Solid 20% (Solubor-type WSP). Pack: 1 Kg.",
                "crops": [
                        "Fruits",
                        "Vegetables",
                        "Cotton",
                        "Canola",
                        "Sunflower"
                ],
                "pests": [
                        "Boron deficiency",
                        "Hollow stem",
                        "Flower drop",
                        "Poor fruit set"
                ],
                "application": "Foliar spray: 250 g per acre in 100 L water",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "250 g/acre in 100 L water",
                "price": "",
                "badge": ""
        },
        {
                "id": 405,
                "name": "Boronium",
                "technical": "Boron Liquid 5% (500ml pack) / Boron Liquid 15% (1 Liter pack)",
                "formulation": "pack)",
                "packSize": "500 ml (5%), 1 Liter (15%)",
                "packPerCarton": "20 (500ml) / 12 (1L)",
                "category": "micronutrients",
                "image": "images/Micro Nutrients/boronium-430x344.jpg",
                "description": "Active ingredient: Boron Liquid 5% (500ml pack) / Boron Liquid 15% (1 Liter pack). Pack: 500 ml (5%), 1 Liter (15%).",
                "crops": [
                        "Fruits",
                        "Vegetables",
                        "Cotton",
                        "Grapes"
                ],
                "pests": [
                        "Boron deficiency"
                ],
                "application": "5% grade: 250 ml per acre in 100 L water | 15% grade: 125 ml per acre in 100 L water",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "5% grade: 250 ml/acre | 15% grade: 125 ml/acre \u2014 both in 100 L water",
                "price": "",
                "badge": "Organic Complex"
        },
        {
                "id": 406,
                "name": "Cotin-K",
                "technical": "1L: Potassium 50% + Nitrogen 4.5% | 2L: Potassium 30%",
                "formulation": "30%",
                "packSize": "1 Liter, 2 Liter",
                "packPerCarton": "12 (1L) / 6 (2L)",
                "category": "micronutrients",
                "image": "images/Micro Nutrients/cotin-k-430x344.jpg",
                "description": "Active ingredient: 1L: Potassium 50% + Nitrogen 4.5% | 2L: Potassium 30%. Pack: 1 Liter, 2 Liter.",
                "crops": [
                        "Fruits",
                        "Vegetables",
                        "Cotton",
                        "Grapes"
                ],
                "pests": [
                        "Potassium deficiency"
                ],
                "application": "Foliar spray: 500 ml per acre in 100 L water",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "500 ml/acre in 100 L water",
                "price": "",
                "badge": "Potassium Rich"
        },
        {
                "id": 407,
                "name": "Cotin-P",
                "technical": "1L: P 44% + K 7.4% + Mg 8% | 2L: Phosphorous 20%",
                "formulation": "20%",
                "packSize": "1 Liter, 2 Liter",
                "packPerCarton": "12 (1L) / 6 (2L)",
                "category": "micronutrients",
                "image": "images/Micro Nutrients/cotin-p-430x344.jpg",
                "description": "Active ingredient: 1L: P 44% + K 7.4% + Mg 8% | 2L: Phosphorous 20%. Pack: 1 Liter, 2 Liter.",
                "crops": [
                        "All Crops",
                        "especially at flowering and rooting stage"
                ],
                "pests": [
                        "Phosphorus and Magnesium deficiency"
                ],
                "application": "Foliar spray: 500 ml per acre in 100 L water",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "500 ml/acre in 100 L water",
                "price": "",
                "badge": "Root Developer"
        },
        {
                "id": 408,
                "name": "Oro-Cal",
                "technical": "Ca 10% + N 4% + K 1% + Fulvic Acid 5% + Ascophyllum Nodosum 5%",
                "formulation": "5%",
                "packSize": "1 Liter",
                "packPerCarton": "12",
                "category": "micronutrients",
                "image": "images/Micro Nutrients/Oro-Cal-430x344.jpg",
                "description": "Active ingredient: Ca 10% + N 4% + K 1% + Fulvic Acid 5% + Ascophyllum Nodosum 5%. Pack: 1 Liter.",
                "crops": [
                        "Fruits",
                        "Vegetables",
                        "Grapes",
                        "Citrus"
                ],
                "pests": [
                        "Calcium deficiency",
                        "Blossom end rot",
                        "Tip burn",
                        "Fruit cracking"
                ],
                "application": "Foliar spray: 500 ml per acre in 100 L water",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "500 ml/acre in 100 L water",
                "price": "",
                "badge": "Premium"
        },
        {
                "id": 409,
                "name": "Sangral Multi",
                "technical": "Chelated Zn 4% + Fe 3% + Mn 3% (EDTA-chelated WSP)",
                "formulation": "WSP)",
                "packSize": "150 gm, 500 gm",
                "packPerCarton": "Not specified",
                "category": "micronutrients",
                "image": "images/Micro Nutrients/sangral-cxk-new-430x344.jpg",
                "description": "Active ingredient: Chelated Zn 4% + Fe 3% + Mn 3% (EDTA-chelated WSP). Pack: 150 gm, 500 gm.",
                "crops": [
                        "All Crops"
                ],
                "pests": [
                        "Zinc",
                        "Iron and Manganese deficiency"
                ],
                "application": "Foliar spray: 250 g per acre in 100 L water",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "250 g/acre in 100 L water",
                "price": "",
                "badge": "Advanced"
        },
        {
                "id": 410,
                "name": "Sangral High-K",
                "technical": "Nitrogen 17% + Phosphorous 7% + Potassium 34% WSF Granule",
                "formulation": "Granule",
                "packSize": "1 Kg",
                "packPerCarton": "16",
                "category": "micronutrients",
                "image": "images/Micro Nutrients/sangral-high-k-430x344.jpg",
                "description": "Active ingredient: Nitrogen 17% + Phosphorous 7% + Potassium 34% WSF Granule. Pack: 1 Kg.",
                "crops": [
                        "All Crops",
                        "especially fruiting and grain filling"
                ],
                "pests": [
                        "Potassium deficiency"
                ],
                "application": "Foliar spray: 500 g per acre in 100 L water | Fertigation: 1 kg per acre",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "500 g/acre foliar in 100 L water | 1 kg/acre fertigation",
                "price": "",
                "badge": "High Potassium"
        },
        {
                "id": 411,
                "name": "Sangral High-N",
                "technical": "Nitrogen 28% + Phosphorous 7% + Potassium 14% WSF Granule",
                "formulation": "Granule",
                "packSize": "1 Kg",
                "packPerCarton": "16",
                "category": "micronutrients",
                "image": "images/Micro Nutrients/sangral-high-n-430x344.jpg",
                "description": "Active ingredient: Nitrogen 28% + Phosphorous 7% + Potassium 14% WSF Granule. Pack: 1 Kg.",
                "crops": [
                        "All Crops",
                        "especially vegetative stage"
                ],
                "pests": [
                        "Nitrogen deficiency",
                        "Slow vegetative growth"
                ],
                "application": "Foliar spray: 500 g per acre in 100 L water | Fertigation: 1 kg per acre",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "500 g/acre foliar in 100 L water | 1 kg/acre fertigation",
                "price": "",
                "badge": "Growth Booster"
        },
        {
                "id": 412,
                "name": "Sangral High-P",
                "technical": "Nitrogen 14% + Phosphorous 34% + Potassium 14% WSF Granule",
                "formulation": "Granule",
                "packSize": "2 Kg",
                "packPerCarton": "8",
                "category": "micronutrients",
                "image": "images/Micro Nutrients/sangral-high-p-430x344.jpg",
                "description": "Active ingredient: Nitrogen 14% + Phosphorous 34% + Potassium 14% WSF Granule. Pack: 2 Kg.",
                "crops": [
                        "All Crops",
                        "especially root development and transplanting"
                ],
                "pests": [
                        "Phosphorus deficiency",
                        "Poor root development"
                ],
                "application": "Foliar spray: 1 kg per acre in 100 L water | Fertigation: 1 kg per acre",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "1 kg/acre foliar in 100 L water | 1 kg/acre fertigation",
                "price": "",
                "badge": "Root Developer"
        },
        {
                "id": 413,
                "name": "Sangral Zn",
                "technical": "Chelated Zinc 15% EDTA-Zn WSP",
                "formulation": "WSP",
                "packSize": "150 gm, 500 gm, 1 kg",
                "packPerCarton": "24 (150g) / 30 (500g) / 12 (1kg)",
                "category": "micronutrients",
                "image": "images/Micro Nutrients/sangral-zn-430x344.jpg",
                "description": "Active ingredient: Chelated Zinc 15% EDTA-Zn WSP. Pack: 150 gm, 500 gm, 1 kg.",
                "crops": [
                        "All Crops",
                        "Rice",
                        "Wheat",
                        "Maize",
                        "Citrus"
                ],
                "pests": [
                        "Zinc deficiency",
                        "White bud",
                        "Little leaf",
                        "Stunted growth"
                ],
                "application": "Foliar spray: 150 g per acre in 100 L water",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "150 g/acre in 100 L water",
                "price": "",
                "badge": "Chelated"
        },
        {
                "id": 414,
                "name": "Turbo Root",
                "technical": "Nitrogen 3% + Phosphorous 16.4% + Potassium 18% + Trace Elements",
                "formulation": "Elements",
                "packSize": "1 Liter",
                "packPerCarton": "12",
                "category": "micronutrients",
                "image": "images/Micro Nutrients/turbo-root-wg-430x344.jpg",
                "description": "Active ingredient: Nitrogen 3% + Phosphorous 16.4% + Potassium 18% + Trace Elements. Pack: 1 Liter.",
                "crops": [
                        "All Crops"
                ],
                "pests": [
                        "Root development deficiency",
                        "Nutrient uptake inefficiency"
                ],
                "application": "Foliar spray: 500 ml per acre in 100 L water | Soil drench: 1 L per acre",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "500 ml/acre foliar in 100 L water | 1 L/acre soil drench",
                "price": "",
                "badge": "Bio-organic"
        }
],

    adjuvants: [
        {
                "id": 501,
                "name": "Vintre",
                "technical": "Orange Oil 6% EC",
                "formulation": "EC",
                "packSize": "100 ml, 800 ml",
                "packPerCarton": "24 (100ml) / 12 (800ml)",
                "category": "adjuvants",
                "image": "images/Adjuvants/Vintre-430x344.jpg",
                "description": "Active ingredient: Orange Oil 6% EC. Pack: 100 ml, 800 ml.",
                "crops": [
                        "All Crops"
                ],
                "pests": [
                        "Improves spray coverage",
                        "adhesion and penetration of agrochemicals"
                ],
                "application": "Add to spray tank: 100 ml per 100 L of spray solution along with any pesticide or fertilizer",
                "safety": "Always wear PPE. Follow label instructions. Keep out of reach of children.",
                "dosage": "100 ml per 100 L spray solution (0.1% v/v)",
                "price": "",
                "badge": "Essential"
        }
]
};

// Helper function to get all products
function getAllProducts() {
    const all = [];
    Object.values(productDatabase).forEach(category => {
        if (Array.isArray(category)) {
            all.push(...category);
        }
    });
    return all;
}

// Helper function to get products by category
function getProductsByCategory(category) {
    const categoryKey = category.toLowerCase() + 's';
    return productDatabase[categoryKey] || productDatabase[category] || [];
}

// Export for use in HTML
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { productDatabase, getAllProducts, getProductsByCategory };
}

