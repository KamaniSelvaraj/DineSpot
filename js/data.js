
// DineSpot Restaurant Menu

const menuItems = [

    // STARTERS

    {
        id: "M01",
        name: "Paneer Tikka",
        category: "Starters",
        price: 249,
        isVeg: true,
        description: "Grilled cottage cheese marinated in aromatic Indian spices.",
        image: "assets/images/paneer-tikka.jpg"
    },
    {
        id: "M02",
        name: "Tandoori Chicken",
        category: "Starters",
        price: 349,
        isVeg: false,
        description: "Tender chicken roasted with traditional tandoori spices.",
        image: "assets/images/tandoori-chicken.jpg"
    },
    {
        id: "M03",
        name: "Crispy Corn",
        category: "Starters",
        price: 199,
        isVeg: true,
        description: "Golden crispy corn tossed with herbs and spices.",
        image: "assets/images/crispy-corn.jpg"
    },
    {
        id: "M04",
        name: "Chicken 65",
        category: "Starters",
        price: 279,
        isVeg: false,
        description: "Spicy South Indian fried chicken with curry leaves.",
        image: "assets/images/chicken-65.jpg"
    },
    {
        id: "M05",
        name: "Veg Spring Rolls",
        category: "Starters",
        price: 189,
        isVeg: true,
        description: "Crispy rolls filled with seasoned vegetables.",
        image: "assets/images/veg-spring-rolls.jpg"
    },
    {
        id: "M06",
        name: "Golden Fried Prawns",
        category: "Starters",
        price: 399,
        isVeg: false,
        description: "Juicy prawns fried to golden perfection.",
        image: "assets/images/fried-prawns.jpg"
    },

    // MAIN COURSE

    {
        id: "M07",
        name: "Butter Chicken",
        category: "Main Course",
        price: 359,
        isVeg: false,
        description: "Tender chicken in a rich and creamy tomato gravy.",
        image: "assets/images/butter-chicken.jpg"
    },
    {
        id: "M08",
        name: "Paneer Butter Masala",
        category: "Main Course",
        price: 289,
        isVeg: true,
        description: "Soft paneer cubes in a buttery tomato sauce.",
        image: "assets/images/paneer-butter-masala.jpg"
    },
    {
        id: "M09",
        name: "Mutton Rogan Josh",
        category: "Main Course",
        price: 449,
        isVeg: false,
        description: "Slow-cooked mutton with aromatic Kashmiri spices.",
        image: "assets/images/mutton-rogan-josh.jpg"
    },
    {
        id: "M10",
        name: "Dal Makhani",
        category: "Main Course",
        price: 239,
        isVeg: true,
        description: "Slow-cooked black lentils with butter and cream.",
        image: "assets/images/dal-makhani.jpg"
    },
    {
        id: "M11",
        name: "Grilled Fish",
        category: "Main Course",
        price: 429,
        isVeg: false,
        description: "Perfectly grilled fish seasoned with lemon and herbs.",
        image: "assets/images/grilled-fish.jpg"
    },
    {
        id: "M12",
        name: "Creamy Mushroom Pasta",
        category: "Main Course",
        price: 299,
        isVeg: true,
        description: "Egg-free pasta with mushrooms in a creamy garlic sauce.",
        image: "assets/images/mushroom-pasta.jpg"
    },

    // BREADS & RICE

    {
        id: "M13",
        name: "Chicken Biryani",
        category: "Breads & Rice",
        price: 299,
        isVeg: false,
        description: "Fragrant basmati rice cooked with chicken and spices.",
        image: "assets/images/chicken-biryani.jpg"
    },
    {
        id: "M14",
        name: "Mutton Biryani",
        category: "Breads & Rice",
        price: 399,
        isVeg: false,
        description: "Traditional biryani with tender mutton and aromatic rice.",
        image: "assets/images/mutton-biryani.jpg"
    },
    {
        id: "M15",
        name: "Vegetable Fried Rice",
        category: "Breads & Rice",
        price: 219,
        isVeg: true,
        description: "Wok-tossed rice with fresh vegetables and seasonings.",
        image: "assets/images/veg-fried-rice.jpg"
    },
    {
        id: "M16",
        name: "Garlic Butter Naan",
        category: "Breads & Rice",
        price: 79,
        isVeg: true,
        description: "Soft Indian flatbread topped with garlic and butter.",
        image: "assets/images/garlic-naan.jpg"
    },
    {
        id: "M17",
        name: "Jeera Rice",
        category: "Breads & Rice",
        price: 159,
        isVeg: true,
        description: "Fluffy basmati rice infused with roasted cumin.",
        image: "assets/images/jeera-rice.jpg"
    },
    {
        id: "M18",
        name: "Chicken Fried Rice",
        category: "Breads & Rice",
        price: 269,
        isVeg: false,
        description: "Wok-fried rice with chicken and fresh vegetables.",
        image: "assets/images/chicken-fried-rice.jpg"
    },

    // DESSERTS

    {
        id: "M19",
        name: "Gulab Jamun",
        category: "Desserts",
        price: 129,
        isVeg: true,
        description: "Soft milk dumplings soaked in fragrant sugar syrup.",
        image: "assets/images/gulab-jamun.jpg"
    },
    {
        id: "M20",
        name: "Chocolate Lava Cake",
        category: "Desserts",
        price: 199,
        isVeg: true,
        description: "Warm eggless chocolate cake with a molten centre.",
        image: "assets/images/lava-cake.jpg"
    },
    {
        id: "M21",
        name: "Vanilla Ice Cream",
        category: "Desserts",
        price: 119,
        isVeg: true,
        description: "Smooth and creamy egg-free vanilla ice cream.",
        image: "assets/images/vanilla-ice-cream.jpg"
    },
    {
        id: "M22",
        name: "Rasmalai",
        category: "Desserts",
        price: 159,
        isVeg: true,
        description: "Soft cottage cheese patties in saffron-flavoured milk.",
        image: "assets/images/rasmalai.jpg"
    },
    {
        id: "M23",
        name: "Chocolate Brownie",
        category: "Desserts",
        price: 179,
        isVeg: false,
        description: "Rich chocolate brownie baked with eggs.",
        image: "assets/images/chocolate-brownie.jpg"
    },
    {
        id: "M24",
        name: "Classic Tiramisu",
        category: "Desserts",
        price: 249,
        isVeg: false,
        description: "Alcohol-free coffee dessert with mascarpone and eggs.",
        image: "assets/images/tiramisu.jpg"
    },

    // BEVERAGES

    {
        id: "M25",
        name: "Fresh Lime Soda",
        category: "Beverages",
        price: 99,
        isVeg: true,
        description: "Refreshing lime juice blended with sparkling soda.",
        image: "assets/images/lime-soda.jpg"
    },
    {
        id: "M26",
        name: "Mango Lassi",
        category: "Beverages",
        price: 149,
        isVeg: true,
        description: "Creamy yoghurt drink blended with sweet mango.",
        image: "assets/images/mango-lassi.jpg"
    },
    {
        id: "M27",
        name: "Cold Coffee",
        category: "Beverages",
        price: 169,
        isVeg: true,
        description: "Chilled coffee blended with milk and ice.",
        image: "assets/images/cold-coffee.jpg"
    },
    {
        id: "M28",
        name: "Virgin Mojito",
        category: "Beverages",
        price: 159,
        isVeg: true,
        description: "Refreshing non-alcoholic mint and lime mocktail.",
        image: "assets/images/virgin-mojito.jpg"
    },
    {
        id: "M29",
        name: "Watermelon Juice",
        category: "Beverages",
        price: 129,
        isVeg: true,
        description: "Freshly blended and naturally refreshing watermelon.",
        image: "assets/images/watermelon-juice.jpg"
    },
    {
        id: "M30",
        name: "Masala Tea",
        category: "Beverages",
        price: 79,
        isVeg: true,
        description: "Traditional Indian tea brewed with aromatic spices.",
        image: "assets/images/masala-tea.jpg"
    }
];

// DineSpot Restaurant Tables

const restaurantTables = [

    // INDOOR TABLES

    { id: "T01", seats: 2, area: "Indoor" },
    { id: "T02", seats: 2, area: "Indoor" },
    { id: "T03", seats: 4, area: "Indoor" },
    { id: "T04", seats: 4, area: "Indoor" },
    { id: "T05", seats: 6, area: "Indoor" },
    { id: "T06", seats: 6, area: "Indoor" },
    { id: "T07", seats: 8, area: "Indoor" },
    { id: "T08", seats: 8, area: "Indoor" },

    // OUTDOOR TABLES

    { id: "T09", seats: 2, area: "Outdoor" },
    { id: "T10", seats: 4, area: "Outdoor" },
    { id: "T11", seats: 4, area: "Outdoor" },
    { id: "T12", seats: 6, area: "Outdoor" },
    { id: "T13", seats: 6, area: "Outdoor" },
    { id: "T14", seats: 8, area: "Outdoor" },

    // PRIVATE ROOM TABLES

    { id: "T15", seats: 4, area: "Private Room" },
    { id: "T16", seats: 6, area: "Private Room" },
    { id: "T17", seats: 10, area: "Private Room" },
    { id: "T18", seats: 12, area: "Private Room" }
];
// Stores customer reservations temporarily

const reservations = [];