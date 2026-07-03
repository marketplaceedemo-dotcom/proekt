export const CATEGORIES = [
  { id:"all",        key:"catAll",         icon:"🛍️" },
  { id:"phones",     key:"catPhones",      icon:"📱", parent:"electronics" },
  { id:"laptops",    key:"catLaptops",     icon:"💻", parent:"electronics" },
  { id:"tv",         key:"catTV",          icon:"📺", parent:"electronics" },
  { id:"audio",      key:"catAudio",       icon:"🎧", parent:"electronics" },
  { id:"gadgets",    key:"catGadgets",     icon:"⌚", parent:"electronics" },
  { id:"men",        key:"catMen",         icon:"👔", parent:"clothes" },
  { id:"women",      key:"catWomen",       icon:"👗", parent:"clothes" },
  { id:"kids",       key:"catKids",        icon:"🧸", parent:"clothes" },
  { id:"shoes",      key:"catShoes",       icon:"👟", parent:"clothes" },
  { id:"bags",       key:"catBags",        icon:"👜", parent:"clothes" },
  { id:"furniture",  key:"catFurniture",   icon:"🛋️", parent:"home" },
  { id:"kitchen",    key:"catKitchen",     icon:"🍳", parent:"home" },
  { id:"sport",      key:"catSport",       icon:"⚽", parent:"sport" },
  { id:"outdoor",    key:"catOutdoor",     icon:"🏕️", parent:"sport" },
  { id:"skincare",   key:"catSkincare",    icon:"💄", parent:"beauty" },
  { id:"hair",       key:"catHair",        icon:"💇", parent:"beauty" },
  { id:"food",       key:"catFood",        icon:"🥗", parent:"food" },
  { id:"drinks",     key:"catDrinks",      icon:"☕", parent:"food" },
  { id:"auto",       key:"catAuto",        icon:"🚗", parent:"auto" },
  { id:"toys",       key:"catToys",        icon:"🎮", parent:"toys" },
  { id:"books",      key:"catBooks",       icon:"📚", parent:"books" },
  { id:"perfume",    key:"catPerfume",     icon:"🌸", parent:"beauty" },
  { id:"jewelry",    key:"catJewelry",     icon:"💍", parent:"beauty" },
  { id:"pets",       key:"catPets",        icon:"🐾", parent:"home" },
];

export const PRODUCTS = [
  // PHONES
  { id:"p1",  name:"iPhone 15 Pro Max 256GB Natural Titanium",       nameRu:"iPhone 15 Pro Max 256GB Natural Titanium",      price:12800000, old:14500000, cat:"phones", img:"https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&h=400&fit=crop", rating:4.9, cnt:3241, brand:"Apple" },
  { id:"p2",  name:"iPhone 14 128GB Midnight Black",                 nameRu:"iPhone 14 128GB Midnight Black",                price:8900000,  old:10200000, cat:"phones", img:"https://images.unsplash.com/photo-1580910051074-3eb694886505?w=400&h=400&fit=crop", rating:4.8, cnt:2100, brand:"Apple" },
  { id:"p3",  name:"Samsung Galaxy S24 Ultra 512GB Titanium",        nameRu:"Samsung Galaxy S24 Ultra 512GB Titanium",       price:13200000, old:15000000, cat:"phones", img:"https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&h=400&fit=crop", rating:4.8, cnt:1876, brand:"Samsung" },
  { id:"p4",  name:"Samsung Galaxy A54 128GB White",                 nameRu:"Samsung Galaxy A54 128GB White",                price:3200000,  old:4100000,  cat:"phones", img:"https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400&h=400&fit=crop", rating:4.5, cnt:934,  brand:"Samsung" },
  { id:"p5",  name:"Xiaomi 14 Pro 512GB Black",                      nameRu:"Xiaomi 14 Pro 512GB Black",                     price:7800000,  old:9200000,  cat:"phones", img:"https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&h=400&fit=crop", rating:4.7, cnt:654,  brand:"Xiaomi" },
  { id:"p6",  name:"Xiaomi Redmi Note 13 Pro 256GB Blue",            nameRu:"Xiaomi Redmi Note 13 Pro 256GB Blue",           price:2800000,  old:3400000,  cat:"phones", img:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop", rating:4.6, cnt:1432, brand:"Xiaomi" },
  { id:"p7",  name:"Oppo Find X7 Ultra 512GB Gold",                  nameRu:"Oppo Find X7 Ultra 512GB Gold",                 price:9500000,  old:11000000, cat:"phones", img:"https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=400&h=400&fit=crop", rating:4.6, cnt:321,  brand:"Oppo" },
  { id:"p8",  name:"OnePlus 12 256GB Silky Black",                   nameRu:"OnePlus 12 256GB Silky Black",                  price:7200000,  old:8800000,  cat:"phones", img:"https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=400&h=400&fit=crop", rating:4.7, cnt:445,  brand:"OnePlus" },

  // LAPTOPS
  { id:"l1",  name:"MacBook Pro 14\" M3 Pro 18GB/512GB Space Black", nameRu:"MacBook Pro 14\" M3 Pro 18GB/512GB",            price:22000000, old:25000000, cat:"laptops", img:"https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&h=400&fit=crop", rating:4.9, cnt:876,  brand:"Apple" },
  { id:"l2",  name:"MacBook Air 15\" M2 8GB/256GB Midnight",         nameRu:"MacBook Air 15\" M2 8GB/256GB",                 price:14500000, old:16000000, cat:"laptops", img:"https://images.unsplash.com/photo-1611186871525-d2d8e4d36cb9?w=400&h=400&fit=crop", rating:4.8, cnt:1234, brand:"Apple" },
  { id:"l3",  name:"Dell XPS 15 9530 Intel i9 32GB/1TB OLED",        nameRu:"Dell XPS 15 9530 Intel i9 32GB/1TB",           price:19500000, old:22000000, cat:"laptops", img:"https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&h=400&fit=crop", rating:4.7, cnt:432,  brand:"Dell" },
  { id:"l4",  name:"ASUS ROG Strix G16 RTX 4070 16GB Gaming",        nameRu:"ASUS ROG Strix G16 RTX 4070 16GB Gaming",      price:16800000, old:19000000, cat:"laptops", img:"https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=400&fit=crop", rating:4.7, cnt:567,  brand:"ASUS" },
  { id:"l5",  name:"Lenovo ThinkPad X1 Carbon Gen 11 Intel i7",      nameRu:"Lenovo ThinkPad X1 Carbon Gen 11 Intel i7",    price:17200000, old:19500000, cat:"laptops", img:"https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=400&h=400&fit=crop", rating:4.8, cnt:298,  brand:"Lenovo" },
  { id:"l6",  name:"HP Spectre x360 14\" OLED 2-in-1 Intel i7",      nameRu:"HP Spectre x360 14\" OLED 2-in-1",            price:15400000, old:17800000, cat:"laptops", img:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop", rating:4.6, cnt:187,  brand:"HP" },

  // TV
  { id:"t1",  name:"Samsung 65\" Neo QLED 4K QN90C Smart TV",        nameRu:"Samsung 65\" Neo QLED 4K QN90C",               price:12500000, old:15000000, cat:"tv", img:"https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=400&h=400&fit=crop", rating:4.8, cnt:765,  brand:"Samsung" },
  { id:"t2",  name:"LG OLED 55\" C3 4K 120Hz evo Smart TV",          nameRu:"LG OLED 55\" C3 4K 120Hz",                    price:10800000, old:13200000, cat:"tv", img:"https://images.unsplash.com/photo-1567690187548-f07b1d7bf5a9?w=400&h=400&fit=crop", rating:4.9, cnt:432,  brand:"LG" },
  { id:"t3",  name:"Sony Bravia XR 75\" X95L Mini LED 4K",           nameRu:"Sony Bravia XR 75\" X95L Mini LED",            price:18900000, old:22000000, cat:"tv", img:"https://images.unsplash.com/photo-1461151304267-38535e780c79?w=400&h=400&fit=crop", rating:4.7, cnt:213,  brand:"Sony" },
  { id:"t4",  name:"Xiaomi TV A2 43\" 4K Smart Android",             nameRu:"Xiaomi TV A2 43\" 4K Smart",                   price:2800000,  old:3500000,  cat:"tv", img:"https://images.unsplash.com/photo-1601944177325-f8867652837f?w=400&h=400&fit=crop", rating:4.5, cnt:876,  brand:"Xiaomi" },

  // AUDIO
  { id:"a1",  name:"Sony WH-1000XM5 Wireless Noise Cancelling",      nameRu:"Sony WH-1000XM5 Беспроводные",                 price:3800000,  old:4800000,  cat:"audio", img:"https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&h=400&fit=crop", rating:4.9, cnt:2341, brand:"Sony" },
  { id:"a2",  name:"Apple AirPods Pro 2 MagSafe USB-C",              nameRu:"Apple AirPods Pro 2 MagSafe USB-C",            price:3200000,  old:3800000,  cat:"audio", img:"https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=400&h=400&fit=crop", rating:4.8, cnt:3210, brand:"Apple" },
  { id:"a3",  name:"JBL Flip 6 Portable Waterproof Speaker",         nameRu:"JBL Flip 6 Портативная колонка",               price:1100000,  old:1400000,  cat:"audio", img:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop", rating:4.7, cnt:1876, brand:"JBL" },
  { id:"a4",  name:"Bose QuietComfort 45 Wireless Headphones",       nameRu:"Bose QuietComfort 45 Беспроводные",            price:4200000,  old:5200000,  cat:"audio", img:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop", rating:4.8, cnt:987,  brand:"Bose" },

  // GADGETS
  { id:"g1",  name:"Apple Watch Series 9 45mm GPS Aluminium",        nameRu:"Apple Watch Series 9 45mm GPS",                price:4200000,  old:5000000,  cat:"gadgets", img:"https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&h=400&fit=crop", rating:4.8, cnt:1543, brand:"Apple" },
  { id:"g2",  name:"Samsung Galaxy Watch 6 Classic 47mm",            nameRu:"Samsung Galaxy Watch 6 Classic 47mm",          price:2800000,  old:3400000,  cat:"gadgets", img:"https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=400&h=400&fit=crop", rating:4.6, cnt:765,  brand:"Samsung" },
  { id:"g3",  name:"iPad Pro 12.9\" M2 Wi-Fi 256GB Space Gray",      nameRu:"iPad Pro 12.9\" M2 Wi-Fi 256GB",              price:16500000, old:19000000, cat:"gadgets", img:"https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=400&fit=crop", rating:4.9, cnt:654,  brand:"Apple" },
  { id:"g4",  name:"DJI Mini 4 Pro Drone 4K HDR Camera",             nameRu:"DJI Mini 4 Pro Дрон 4K HDR",                  price:8900000,  old:10500000, cat:"gadgets", img:"https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=400&h=400&fit=crop", rating:4.8, cnt:321,  brand:"DJI" },
  { id:"g5",  name:"Xiaomi Mi Band 8 Pro Fitness Tracker",           nameRu:"Xiaomi Mi Band 8 Pro Фитнес-трекер",           price:480000,   old:650000,   cat:"gadgets", img:"https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400&h=400&fit=crop", rating:4.5, cnt:2341, brand:"Xiaomi" },

  // MEN CLOTHES
  { id:"m1",  name:"Hugo Boss Regular Fit Polo Shirt Navy Blue",     nameRu:"Hugo Boss Поло Slim Fit темно-синий",          price:980000,   old:1400000,  cat:"men", img:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop", rating:4.6, cnt:432,  brand:"Hugo Boss" },
  { id:"m2",  name:"Levi's 501 Original Fit Jeans Medium Blue",      nameRu:"Levi's 501 Original Fit джинсы",               price:780000,   old:1000000,  cat:"men", img:"https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop", rating:4.5, cnt:876,  brand:"Levi's" },
  { id:"m3",  name:"Adidas Originals Classics Track Jacket Black",   nameRu:"Adidas Originals Спортивная куртка",           price:1200000,  old:1600000,  cat:"men", img:"https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=400&fit=crop", rating:4.7, cnt:543,  brand:"Adidas" },
  { id:"m4",  name:"Tommy Hilfiger Slim Fit Chinos Khaki",           nameRu:"Tommy Hilfiger Чинос Slim Fit хаки",           price:850000,   old:1100000,  cat:"men", img:"https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&h=400&fit=crop", rating:4.4, cnt:234,  brand:"Tommy Hilfiger" },

  // WOMEN CLOTHES
  { id:"w1",  name:"Zara Floral Midi Dress Summer Collection",       nameRu:"Zara Цветочное миди платье",                   price:680000,   old:950000,   cat:"women", img:"https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=400&fit=crop", rating:4.5, cnt:765,  brand:"Zara" },
  { id:"w2",  name:"H&M Premium Cotton Blouse White Elegant",        nameRu:"H&M Хлопковая блузка белая",                   price:320000,   old:450000,   cat:"women", img:"https://images.unsplash.com/photo-1485231183945-fffde7cc051e?w=400&h=400&fit=crop", rating:4.3, cnt:432,  brand:"H&M" },
  { id:"w3",  name:"Massimo Dutti Wool Blend Midi Skirt Beige",      nameRu:"Massimo Dutti Юбка из шерсти бежевая",         price:920000,   old:1250000,  cat:"women", img:"https://images.unsplash.com/photo-1583496661160-fb5218310c04?w=400&h=400&fit=crop", rating:4.6, cnt:234,  brand:"Massimo Dutti" },
  { id:"w4",  name:"Mango Faux Leather Biker Jacket Black",          nameRu:"Mango Куртка из искусственной кожи",           price:1100000,  old:1500000,  cat:"women", img:"https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop", rating:4.7, cnt:543,  brand:"Mango" },

  // SHOES
  { id:"sh1", name:"Nike Air Max 270 React ENG Men Running White",   nameRu:"Nike Air Max 270 React мужские белые",         price:1200000,  old:1600000,  cat:"shoes", img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop", rating:4.7, cnt:1234, brand:"Nike" },
  { id:"sh2", name:"Adidas Ultraboost 23 Men Running Shoes Black",   nameRu:"Adidas Ultraboost 23 мужские беговые",         price:1450000,  old:1900000,  cat:"shoes", img:"https://images.unsplash.com/photo-1608231387042-66d1773d3028?w=400&h=400&fit=crop", rating:4.8, cnt:876,  brand:"Adidas" },
  { id:"sh3", name:"New Balance 574 Classic Unisex Sneakers Grey",   nameRu:"New Balance 574 Classic унисекс серые",        price:980000,   old:1300000,  cat:"shoes", img:"https://images.unsplash.com/photo-1539185441755-769473a23570?w=400&h=400&fit=crop", rating:4.6, cnt:654,  brand:"New Balance" },
  { id:"sh4", name:"Vans Old Skool Classic Check Black White",        nameRu:"Vans Old Skool Classic черно-белые",           price:680000,   old:900000,   cat:"shoes", img:"https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400&h=400&fit=crop", rating:4.5, cnt:987,  brand:"Vans" },
  { id:"sh5", name:"Nike Air Force 1 Low '07 White Triple",          nameRu:"Nike Air Force 1 Low белые",                   price:1100000,  old:1400000,  cat:"shoes", img:"https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400&h=400&fit=crop", rating:4.8, cnt:2341, brand:"Nike" },

  // KIDS
  { id:"k1",  name:"Lego Technic Bugatti Chiron Speed Car Set",      nameRu:"Lego Technic Bugatti Chiron",                  price:3200000,  old:4000000,  cat:"kids", img:"https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400&h=400&fit=crop", rating:4.9, cnt:654,  brand:"Lego" },
  { id:"k2",  name:"Adidas Infant Stan Smith Crib Shoes White",      nameRu:"Adidas Детские Stan Smith белые",              price:420000,   old:580000,   cat:"kids", img:"https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400&h=400&fit=crop", rating:4.6, cnt:321,  brand:"Adidas" },

  // FURNITURE
  { id:"f1",  name:"IKEA SÖDERHAMN 4-Seat Sofa with Chaise Lounge",  nameRu:"IKEA SÖDERHAMN 4-местный диван с кушеткой",    price:8500000,  old:10500000, cat:"furniture", img:"https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop", rating:4.5, cnt:432,  brand:"IKEA" },
  { id:"f2",  name:"IKEA ALEX Drawer Unit White 9 Drawers",          nameRu:"IKEA ALEX Комод с ящиками белый",              price:1800000,  old:2200000,  cat:"furniture", img:"https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=400&h=400&fit=crop", rating:4.7, cnt:765,  brand:"IKEA" },
  { id:"f3",  name:"Dining Table Set 6 Person Solid Oak Wood",       nameRu:"Обеденный стол 6 персон дубовый",              price:5600000,  old:7200000,  cat:"furniture", img:"https://images.unsplash.com/photo-1549187774-b4e9b0445b41?w=400&h=400&fit=crop", rating:4.6, cnt:213,  brand:"HomeStyle" },

  // KITCHEN
  { id:"ki1", name:"Dyson V15 Detect Absolute Vacuum Cleaner",       nameRu:"Dyson V15 Detect Absolute пылесос",            price:6800000,  old:8500000,  cat:"kitchen", img:"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop", rating:4.8, cnt:876,  brand:"Dyson" },
  { id:"ki2", name:"KitchenAid Artisan Series 5 Qt Stand Mixer Red", nameRu:"KitchenAid Artisan 5 Qt миксер красный",       price:5400000,  old:6800000,  cat:"kitchen", img:"https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=400&h=400&fit=crop", rating:4.9, cnt:543,  brand:"KitchenAid" },
  { id:"ki3", name:"Tefal Ingenio Premium Cookware Set 13 pcs",      nameRu:"Tefal Ingenio Premium набор 13 предметов",     price:1800000,  old:2400000,  cat:"kitchen", img:"https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop", rating:4.7, cnt:765,  brand:"Tefal" },
  { id:"ki4", name:"Nespresso Vertuo Next Premium Coffee Machine",   nameRu:"Nespresso Vertuo Next кофемашина",             price:2200000,  old:2800000,  cat:"kitchen", img:"https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop", rating:4.6, cnt:432,  brand:"Nespresso" },

  // SPORT
  { id:"sp1", name:"Wilson Pro Staff RF97 Tennis Racket Roger",      nameRu:"Wilson Pro Staff RF97 теннисная ракетка",      price:1800000,  old:2200000,  cat:"sport", img:"https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=400&h=400&fit=crop", rating:4.8, cnt:234,  brand:"Wilson" },
  { id:"sp2", name:"Adidas Champions League Football Size 5",        nameRu:"Adidas Champions League мяч размер 5",         price:680000,   old:900000,   cat:"sport", img:"https://images.unsplash.com/photo-1546519638492-c9db8aa10f0a?w=400&h=400&fit=crop", rating:4.7, cnt:876,  brand:"Adidas" },
  { id:"sp3", name:"Garmin Forerunner 965 GPS Running Watch",        nameRu:"Garmin Forerunner 965 GPS часы для бега",      price:4800000,  old:5800000,  cat:"sport", img:"https://images.unsplash.com/photo-1523475496153-3a37f7f0e74d?w=400&h=400&fit=crop", rating:4.8, cnt:321,  brand:"Garmin" },
  { id:"sp4", name:"Bowflex SelectTech 552 Adjustable Dumbbells",    nameRu:"Bowflex SelectTech 552 гантели регулируемые",  price:3200000,  old:4000000,  cat:"sport", img:"https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=400&fit=crop", rating:4.7, cnt:432,  brand:"Bowflex" },
  { id:"sp5", name:"Yoga Mat Premium 6mm Non-Slip TPE Purple",       nameRu:"Коврик для йоги 6мм нескользящий TPE",        price:280000,   old:400000,   cat:"sport", img:"https://images.unsplash.com/photo-1601925228933-b91e9f7bc61a?w=400&h=400&fit=crop", rating:4.5, cnt:1234, brand:"Lululemon" },

  // BEAUTY
  { id:"b1",  name:"La Mer Moisturizing Cream 60ml Luxury Skincare", nameRu:"La Mer Увлажняющий крем 60мл",                price:4500000,  old:5800000,  cat:"skincare", img:"https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=400&fit=crop", rating:4.8, cnt:432,  brand:"La Mer" },
  { id:"b2",  name:"Dyson Airwrap Multi-Styler Complete Long",       nameRu:"Dyson Airwrap мультистайлер длинные волосы",  price:5800000,  old:7200000,  cat:"hair", img:"https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=400&h=400&fit=crop", rating:4.9, cnt:876,  brand:"Dyson" },
  { id:"b3",  name:"Charlotte Tilbury Hollywood Flawless Filter 30ml",nameRu:"Charlotte Tilbury Hollywood Filter 30мл",   price:580000,   old:780000,   cat:"skincare", img:"https://images.unsplash.com/photo-1512207736890-6ffed8a84e8d?w=400&h=400&fit=crop", rating:4.7, cnt:654,  brand:"Charlotte Tilbury" },
  { id:"b4",  name:"Chanel No.5 Eau de Parfum 100ml Spray",         nameRu:"Chanel No.5 Парфюмерная вода 100мл",          price:2800000,  old:3500000,  cat:"perfume", img:"https://images.unsplash.com/photo-1541643600914-78b084683702?w=400&h=400&fit=crop", rating:4.9, cnt:1234, brand:"Chanel" },
  { id:"b5",  name:"Dior Sauvage Eau de Parfum 200ml Men",          nameRu:"Dior Sauvage Парфюмерная вода 200мл мужской", price:3200000,  old:4000000,  cat:"perfume", img:"https://images.unsplash.com/photo-1595535873420-a599195b3f4a?w=400&h=400&fit=crop", rating:4.8, cnt:987,  brand:"Dior" },

  // FOOD
  { id:"fo1", name:"Nescafe Gold Premium Blend Instant Coffee 200g", nameRu:"Nescafe Gold растворимый кофе 200г",           price:95000,    old:120000,   cat:"food", img:"https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&h=400&fit=crop", rating:4.7, cnt:4321, brand:"Nescafe" },
  { id:"fo2", name:"Lindt Excellence 90% Dark Chocolate Bar 100g",  nameRu:"Lindt Excellence 90% тёмный шоколад 100г",    price:48000,    old:65000,    cat:"food", img:"https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=400&h=400&fit=crop", rating:4.8, cnt:2341, brand:"Lindt" },
  { id:"fo3", name:"Lay's Classic Potato Chips Party Pack 350g",    nameRu:"Lay's Чипсы классические 350г",                price:32000,    old:45000,    cat:"food", img:"https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400&h=400&fit=crop", rating:4.4, cnt:3210, brand:"Lay's" },
  { id:"fo4", name:"Lipton Yellow Label Black Tea 100 Bags",        nameRu:"Lipton Yellow Label чёрный чай 100 пакетов",   price:42000,    old:58000,    cat:"drinks", img:"https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=400&fit=crop", rating:4.6, cnt:1876, brand:"Lipton" },
  { id:"fo5", name:"Red Bull Energy Drink 250ml Pack of 12",        nameRu:"Red Bull энергетик 250мл упаковка 12 шт",      price:185000,   old:240000,   cat:"drinks", img:"https://images.unsplash.com/photo-1612275955388-a82a1a6ea285?w=400&h=400&fit=crop", rating:4.5, cnt:2100, brand:"Red Bull" },

  // AUTO
  { id:"au1", name:"Michelin Pilot Sport 4S 245/35 R20 Summer Tire",nameRu:"Michelin Pilot Sport 4S 245/35 R20 летняя",    price:1800000,  old:2200000,  cat:"auto", img:"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop", rating:4.8, cnt:432,  brand:"Michelin" },
  { id:"au2", name:"AXMA Engine Cleaner Professional 500ml Spray",  nameRu:"AXMA Очиститель двигателя 500мл",              price:28000,    old:35000,    cat:"auto", img:"https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&h=400&fit=crop", rating:4.7, cnt:876,  brand:"AXMA" },
  { id:"au3", name:"Garmin DriveSmart 76 GPS Car Navigator 7\"",    nameRu:"Garmin DriveSmart 76 GPS навигатор 7\"",       price:1200000,  old:1500000,  cat:"auto", img:"https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=400&fit=crop", rating:4.6, cnt:321,  brand:"Garmin" },

  // TOYS
  { id:"to1", name:"Nintendo Switch OLED Model Neon Blue/Red",      nameRu:"Nintendo Switch OLED неоновый синий/красный",  price:4800000,  old:5800000,  cat:"toys", img:"https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=400&h=400&fit=crop", rating:4.9, cnt:1234, brand:"Nintendo" },
  { id:"to2", name:"PlayStation 5 Console Disc Edition White",      nameRu:"PlayStation 5 дисковая версия белая",          price:8500000,  old:10000000, cat:"toys", img:"https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&h=400&fit=crop", rating:4.9, cnt:2341, brand:"Sony" },
  { id:"to3", name:"Xbox Series X 1TB Console Black",               nameRu:"Xbox Series X 1TB консоль чёрная",             price:7200000,  old:8800000,  cat:"toys", img:"https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=400&h=400&fit=crop", rating:4.8, cnt:1765, brand:"Microsoft" },

  // BOOKS
  { id:"bk1", name:"Harry Potter Complete Collection 7 Books Box",  nameRu:"Гарри Поттер полная коллекция 7 книг",         price:580000,   old:780000,   cat:"books", img:"https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=400&fit=crop", rating:5.0, cnt:3210, brand:"Bloomsbury" },
  { id:"bk2", name:"Atomic Habits James Clear Paperback English",   nameRu:"Atomic Habits Джеймс Клир на английском",      price:185000,   old:250000,   cat:"books", img:"https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=400&fit=crop", rating:4.9, cnt:2100, brand:"Avery" },

  // JEWELRY
  { id:"j1",  name:"Pandora Moments Sterling Silver Bracelet",      nameRu:"Pandora Moments браслет из серебра",           price:980000,   old:1300000,  cat:"jewelry", img:"https://images.unsplash.com/photo-1573408301185-9519f94815b9?w=400&h=400&fit=crop", rating:4.8, cnt:876,  brand:"Pandora" },
  { id:"j2",  name:"Swarovski Crystal Drop Earrings Gold Plated",   nameRu:"Swarovski серьги с кристаллами позолоченные",  price:680000,   old:900000,   cat:"jewelry", img:"https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=400&fit=crop", rating:4.7, cnt:543,  brand:"Swarovski" },

  // PETS
  { id:"pe1", name:"Royal Canin Adult Cat Food Indoor 10kg",        nameRu:"Royal Canin корм для кошек Indoor 10кг",       price:580000,   old:720000,   cat:"pets", img:"https://images.unsplash.com/photo-1589883661923-6476cb0ae9f2?w=400&h=400&fit=crop", rating:4.8, cnt:1234, brand:"Royal Canin" },

  // BAGS
  { id:"ba1", name:"Michael Kors Jet Set Travel Tote Bag Black",    nameRu:"Michael Kors Jet Set сумка-тоут чёрная",       price:2200000,  old:2800000,  cat:"bags", img:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=400&fit=crop", rating:4.7, cnt:432,  brand:"Michael Kors" },
  { id:"ba2", name:"Samsonite S'Cure Spinner 75cm Suitcase Black",  nameRu:"Samsonite S'Cure чемодан 75см чёрный",         price:3800000,  old:4800000,  cat:"bags", img:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop", rating:4.8, cnt:765,  brand:"Samsonite" },

  // OUTDOOR
  { id:"ou1", name:"The North Face Nuptse 700 Down Jacket Black",   nameRu:"The North Face Nuptse 700 пуховик чёрный",     price:3200000,  old:4200000,  cat:"outdoor", img:"https://images.unsplash.com/photo-1544923246-77307dd654cb?w=400&h=400&fit=crop", rating:4.8, cnt:654,  brand:"The North Face" },
  { id:"ou2", name:"Coleman Sundome 4 Person Camping Tent Green",   nameRu:"Coleman Sundome палатка 4 персоны зелёная",    price:1200000,  old:1600000,  cat:"outdoor", img:"https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=400&h=400&fit=crop", rating:4.6, cnt:321,  brand:"Coleman" },
];

export const SEARCH_SUGGESTIONS = [
  "iPhone 15", "Samsung Galaxy", "Nike Air Max", "MacBook Pro",
  "Sony WH-1000XM5", "Adidas Ultraboost", "iPad Pro", "Apple Watch",
  "Nescafe Gold", "Lego Technic", "Harry Potter", "PlayStation 5",
  "Dyson V15", "KitchenAid", "Chanel No.5", "Wilson Tennis",
  "Xiaomi Mi Band", "JBL Flip", "Zara ko'ylak", "Levi's jeans",
];
