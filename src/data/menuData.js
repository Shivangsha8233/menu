export const MENU_DATA = {
    NON_VEG: [
        {
            category: "Chicken Burgers",
            items: [
                { id: "nv-b1", name: "Buzzit Burger", price: 75, description: "Classic chicken burger with a buzz of flavor.", type: "non-veg", isBestSeller: true, image: "/images/buzzit_burger_v2.png" },
                { id: "nv-b2", name: "Mini Tornado Burger", price: 80, description: "Small in size, big on whirlwind taste.", type: "non-veg", image: "/images/mini_tornado_burger_v2.png" },
                { id: "nv-b3", name: "Big Byt Burger", price: 95, description: "A hearty bite for the hungry.", type: "non-veg", isSpecial: true, image: "/images/big_byt_burger_v2.png" },
                { id: "nv-b4", name: "Addyctive Burger", price: 90, description: "You won't be able to stop at just one.", type: "non-veg", image: "/images/addyctive_burger_v2.png" },
                { id: "nv-b5", name: "Tornado Burger", price: 95, description: "A powerful storm of chicken and spices.", type: "non-veg", image: "/images/tornado_burger_v2.png" },
                { id: "nv-b6", name: "Big Bang Burger", price: 120, description: "The ultimate explosive flavor experience.", type: "non-veg", image: "/images/big_bang_burger_v2.png" },
                { id: "nv-b7", name: "Bar B Q Burger", price: 99, description: "Smoky BBQ sauce paired with tender chicken.", type: "non-veg", image: "/images/bar_b_q_burger_v2.png" },
            ]
        },
        {
            category: "Chicken Wraps",
            items: [
                { id: "nv-w1", name: "Roll D Wrap", price: 75, description: "Simple, clean, and delicious chicken wrap.", type: "non-veg", image: "/images/rocket_wrap.png" },
                { id: "nv-w2", name: "Rocket Wrap", price: 90, description: "Blast off with this spicy chicken wrap.", type: "non-veg", image: "/images/rocket_wrap.png" },
                { id: "nv-w3", name: "Wrapchik Wrap", price: 90, description: "The local favorite with a Wrapstic twist.", type: "non-veg", image: "/images/rocket_wrap.png" },
                { id: "nv-w4", name: "Addy Wrap", price: 99, description: "Premium chicken wrap with extra fillings.", type: "non-veg", image: "/images/rocket_wrap.png" },
                { id: "nv-w5", name: "Bar B Q Wrap", price: 99, description: "Smoky BBQ goodness in a handy wrap.", type: "non-veg", image: "/images/rocket_wrap.png" },
            ]
        },
        {
            category: "Chicken Fillets",
            items: [
                { id: "nv-f1", name: "Buzz Meal", price: 100, description: "3 fillet + fries + dip.", type: "non-veg", isBestSeller: true, image: "/images/buzz_meal.png" },
                { id: "nv-f2", name: "Burpy Meal", price: 240, description: "10 fillet + fries + dip.", type: "non-veg", image: "/images/buzz_meal.png" },
                { id: "nv-f3", name: "6 Fillets", price: 140, description: "A generous portion of crispy chicken fillets.", type: "non-veg", image: "/images/buzz_meal.png" },
                { id: "nv-f4", name: "Chicken Pop Regular", price: 100, description: "16 pcs of bite-sized chicken joy.", type: "non-veg", image: "/images/buzz_meal.png" },
                { id: "nv-f5", name: "Chicken Pop Large", price: 170, description: "30 pcs of bite-sized chicken joy.", type: "non-veg", image: "/images/buzz_meal.png" },
            ]
        },
        {
            category: "Chicken Meals",
            items: [
                { id: "nv-m1", name: "Fully Loaded Meal", price: 390, description: "Everything you need and more.", type: "non-veg", image: "/images/buzz_meal.png" },
                { id: "nv-m2", name: "Tiny Meal", price: 120, description: "2 pcs fried chicken for a light meal.", type: "non-veg", image: "/images/buzz_meal.png" },
                { id: "nv-m3", name: "Drumsticks 1 pc", price: 65, description: "Single piece of juicy fried chicken drumstick.", type: "non-veg", image: "/images/buzz_meal.png" },
                { id: "nv-m4", name: "Drumsticks 4 pcs", price: 240, description: "4 pieces of juicy fried chicken drumstick.", type: "non-veg", image: "/images/buzz_meal.png" },
                { id: "nv-m5", name: "Drumsticks 8 pcs", price: 430, description: "8 pieces of juicy fried chicken drumstick.", type: "non-veg", image: "/images/buzz_meal.png" },
            ]
        },
        {
            category: "Chicken Pizza",
            items: [
                { id: "nv-p1", name: "BBQ Pizza Small", price: 160, description: "Smoky BBQ chicken on a crispy small base.", type: "non-veg", image: "/images/bbq_pizza.png" },
                { id: "nv-p2", name: "BBQ Pizza Large", price: 270, description: "Smoky BBQ chicken on a crispy large base.", type: "non-veg", image: "/images/bbq_pizza.png" },
            ]
        }
    ],
    VEG: [
        {
            category: "Veg Burgers",
            items: [
                { id: "v-b1", name: "Yummy Burger", price: 60, description: "Classic veg patty with fresh greens.", type: "veg", isBestSeller: true, image: "/images/yummy_burger.png" },
                { id: "v-b2", name: "Veg Delight Burger", price: 80, description: "Extra veggies for a delightful crunch.", type: "veg", image: "/images/yummy_burger.png" },
                { id: "v-b3", name: "Penny Burger", price: 80, description: "Affordable and satisfying veg burger.", type: "veg", image: "/images/yummy_burger.png" },
                { id: "v-b4", name: "Maxi Burger", price: 80, description: "Maximum flavor in every bite.", type: "veg", image: "/images/yummy_burger.png" },
                { id: "v-b5", name: "Jumbo Burger", price: 90, description: "The big one for serious hunger.", type: "veg", image: "/images/yummy_burger.png" },
            ]
        },
        {
            category: "Veg Wraps",
            items: [
                { id: "v-w1", name: "Fairy Wrap", price: 60, description: "Light and magical vegetable wrap.", type: "veg", image: "/images/paneer_wrap.png" },
                { id: "v-w2", name: "Munchy Wrap", price: 70, description: "Crunchy veggies wrapped in a soft tortilla.", type: "veg", image: "/images/paneer_wrap.png" },
                { id: "v-w3", name: "Chilly Wrap", price: 70, description: "Spicy kick for veggie lovers.", type: "veg", image: "/images/paneer_wrap.png" },
                { id: "v-w4", name: "Paneer Chilly Wrap", price: 80, description: "Spicy paneer cubes with fresh veggies.", type: "veg", image: "/images/paneer_wrap.png" },
                { id: "v-w5", name: "Paneer Mexicana Wrap", price: 80, description: "Mexican spices meets Indian paneer.", type: "veg", image: "/images/paneer_wrap.png" },
                { id: "v-w6", name: "Paneer Makhni Wrap", price: 80, description: "Creamy makhni gravy with cottage cheese.", type: "veg", image: "/images/paneer_wrap.png" },
            ]
        },
        {
            category: "Veg Fries",
            items: [
                { id: "v-f1", name: "French Fries Regular", price: 60, description: "Classic salted golden fries.", type: "veg", image: "/images/masala_fries.png" },
                { id: "v-f2", name: "French Fries Large", price: 110, description: "Classic salted golden fries - Large.", type: "veg", image: "/images/masala_fries.png" },
                { id: "v-f3", name: "Masala Fries Regular", price: 70, description: "Fries with a spicy Indian twist.", type: "veg", image: "/images/masala_fries.png" },
                { id: "v-f4", name: "Masala Fries Large", price: 120, description: "Fries with a spicy Indian twist - Large.", type: "veg", image: "/images/masala_fries.png" },
                { id: "v-f5", name: "Veg Pop Regular", price: 70, description: "Bite-sized vegetable poppers.", type: "veg", image: "/images/masala_fries.png" },
                { id: "v-f6", name: "Veg Pop Large", price: 120, description: "Bite-sized vegetable poppers - Large.", type: "veg", image: "/images/masala_fries.png" },
                { id: "v-f7", name: "Paneer Strips", price: 85, description: "Crispy fried paneer finger food.", type: "veg", image: "/images/masala_fries.png" },
                { id: "v-f8", name: "Veg Fillets", price: 110, description: "Panko crusted vegetable fillets.", type: "veg", image: "/images/masala_fries.png" },
                { id: "v-f9", name: "Peri Peri Fries", price: 130, description: "Fries dusted with spicy peri peri seasoning.", type: "veg", isBestSeller: true, image: "/images/masala_fries.png" },
            ]
        },
        {
            category: "Veg Pizza",
            items: [
                { id: "v-p1", name: "TOC Pizza Small", price: 140, description: "Tomato, Onion, Capsicum classic.", type: "veg", image: "/images/bbq_pizza.png" },
                { id: "v-p2", name: "TOC Pizza Large", price: 190, description: "Tomato, Onion, Capsicum classic.", type: "veg", image: "/images/bbq_pizza.png" },
                { id: "v-p3", name: "Spicy Pizza Small", price: 160, description: "Hot and spicy vegetable pizza.", type: "veg", image: "/images/bbq_pizza.png" },
                { id: "v-p4", name: "Spicy Pizza Large", price: 210, description: "Hot and spicy vegetable pizza.", type: "veg", image: "/images/bbq_pizza.png" },
                { id: "v-p5", name: "Cheese Pizza Small", price: 170, description: "Loaded with melting mozzarella.", type: "veg", image: "/images/bbq_pizza.png" },
                { id: "v-p6", name: "Cheese Pizza Large", price: 220, description: "Loaded with melting mozzarella.", type: "veg", image: "/images/bbq_pizza.png" },
                { id: "v-p7", name: "Paneer Pizza Small", price: 190, description: "Cubes of paneer with veggies.", type: "veg", image: "/images/bbq_pizza.png" },
                { id: "v-p8", name: "Paneer Pizza Large", price: 260, description: "Cubes of paneer with veggies.", type: "veg", image: "/images/bbq_pizza.png" },
            ]
        },
        {
            category: "Shakes",
            items: [
                { id: "s-1", name: "Strawberry", price: 70, description: "Creamy strawberry thick shake.", type: "veg", image: "/images/strawberry_shake.png" },
                { id: "s-2", name: "Black Currant", price: 70, description: "Refreshing black currant thick shake.", type: "veg", image: "/images/strawberry_shake.png" },
                { id: "s-3", name: "Mango", price: 80, description: "Sweet alphonso mango shake.", type: "veg", image: "/images/strawberry_shake.png" },
                { id: "s-4", name: "Green Apple", price: 80, description: "Tart and sweet green apple shake.", type: "veg", image: "/images/strawberry_shake.png" },
                { id: "s-5", name: "Paan", price: 80, description: "Traditional paan flavored shake.", type: "veg", image: "/images/strawberry_shake.png" },
                { id: "s-6", name: "Butterscotch", price: 80, description: "Classic butterscotch thick shake.", type: "veg", image: "/images/strawberry_shake.png" },
                { id: "s-7", name: "Blueberry", price: 80, description: "Bursting with blueberry flavor.", type: "veg", image: "/images/strawberry_shake.png" },
                { id: "s-8", name: "Cold Coffee", price: 80, description: "Rich and creamy cold brewed coffee.", type: "veg", image: "/images/strawberry_shake.png" },
                { id: "s-9", name: "Hot Coffee", price: 40, description: "Warm and comforting hot coffee.", type: "veg", image: "/images/strawberry_shake.png" },
            ]
        },
        {
            category: "Dips & Extras",
            items: [
                { id: "e-1", name: "Mayo Dip", price: 15, description: "Classic creamy mayonnaise.", type: "veg", image: "/images/buzz_meal.png" },
                { id: "e-2", name: "Chilly Dip", price: 20, description: "Spicy chili dip for an extra kick.", type: "veg", image: "/images/buzz_meal.png" },
                { id: "e-3", name: "Tandoori Dip", price: 25, description: "Traditional tandoori flavored dip.", type: "veg", image: "/images/buzz_meal.png" },
                { id: "e-4", name: "Chipotle Dip", price: 20, description: "Smoky and spicy chipotle dip.", type: "veg", image: "/images/buzz_meal.png" },
                { id: "e-5", name: "Extra Bun", price: 15, description: "One additional soft burger bun.", type: "veg", image: "/images/buzz_meal.png" },
            ]
        }
    ]
};
