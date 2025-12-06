// Runs automatically on first DB init
print('Running MongoDB initialization script...');

db.createCollection('items');

db.items.insertMany([
  { name: "Spider Man Toy", description: "Action figure toy", salesCount: 25, attributes: ["toy", "action", "spiderman"] },
  { name: "Iron Man Helmet", description: "Cosplay helmet", salesCount: 15, attributes: ["cosplay", "ironman", "helmet"] },
  { name: "Captain America Shield", description: "Replica shield", salesCount: 10, attributes: ["cosplay", "captainamerica", "shield"] },
  { name: "Hulk Figure", description: "Collectible figure", salesCount: 5, attributes: ["toy", "hulk", "collectible"] },
  { name: "Thor Hammer", description: "Mighty Mjolnir toy", salesCount: 20, attributes: ["toy", "thor", "hammer"] },
  { name: "Black Widow Costume", description: "Cosplay outfit", salesCount: 7, attributes: ["cosplay", "blackwidow", "costume"] },
  { name: "Doctor Strange Cloak", description: "Magic cloak for cosplay", salesCount: 12, attributes: ["cosplay", "doctorstrange", "cloak"] },
  { name: "Spider-Man Mask", description: "Full face mask", salesCount: 30, attributes: ["toy", "spiderman", "mask"] },
  { name: "Ant-Man Suit", description: "Miniature suit replica", salesCount: 8, attributes: ["cosplay", "antman", "suit"] },
  { name: "Black Panther Gloves", description: "Protective cosplay gloves", salesCount: 6, attributes: ["cosplay", "blackpanther", "gloves"] },
  { name: "Wolverine Claws", description: "X-Men claw set", salesCount: 14, attributes: ["cosplay", "wolverine", "claws"] },
  { name: "Deadpool Mask", description: "Red and black full mask", salesCount: 18, attributes: ["cosplay", "deadpool", "mask"] },
  { name: "Venom Figure", description: "Collectible Venom figure", salesCount: 9, attributes: ["toy", "venom", "figure"] },
  { name: "Groot Plush", description: "Cute Groot plush toy", salesCount: 22, attributes: ["toy", "groot", "plush"] },
  { name: "Rocket Raccoon Blaster", description: "Toy blaster for Rocket", salesCount: 13, attributes: ["toy", "rocket", "blaster"] },
  { name: "Star-Lord Helmet", description: "Cosplay helmet replica", salesCount: 11, attributes: ["cosplay", "starlord", "helmet"] },
  { name: "Spider-Gwen Figure", description: "Action figure collectible", salesCount: 17, attributes: ["toy", "spidergwen", "figure"] },
  { name: "Iron Man Gauntlets", description: "Cosplay hand armor", salesCount: 19, attributes: ["cosplay", "ironman", "gauntlets"] },
  { name: "Thor Lightning Sword", description: "Weapon cosplay prop", salesCount: 4, attributes: ["cosplay", "thor", "sword"] },
  { name: "Hawkeye Bow", description: "Toy bow and arrow", salesCount: 16, attributes: ["toy", "hawkeye", "bow"] }
]);

print('Inserted 20 sample items with attributes');
