const sections = [
  ["Starters – Vegetarian", [
    ["Veg Manchurian 12pc", 149], ["Gobi Manchurian 10pc", 149], ["Paneer Manchurian 8pc", 169],
    ["Mushroom 65", 169], ["Paneer Tikka 8pc", 219], ["Crispy Corn", 159],
    ["Garlic Chana Dry", 149], ["Chana Masala", 109],
  ]],
  ["Soups – Vegetarian", [
    ["Veggie Soup", 59], ["Sweet Corn Soup", 69], ["Hot & Sour Soup", 69],
    ["Mushroom Baby Corn Soup", 69], ["Veg Manchow Soup", 99], ["Spicy Baby Corn Soup", 89],
  ]],
  ["Salads", [
    ["Green Salad", 59], ["Russian Salad", 99], ["Cucumber Salad", 49],
    ["Onion Salad – Large", 29], ["Sprout Salad", 89], ["Kachumber Salad", 59], ["Fruit Salad", 149],
  ]],
  ["Chinese – Vegetarian", [
    ["Veg Fried Rice", 149], ["Veg Hakka Noodles – Full", 149], ["Chilli Paneer 10pcs", 249],
  ]],
  ["Rice & Noodles – Vegetarian", [
    ["Steamed Rice", 49], ["Jeera Rice", 149], ["Ghee Rice", 199], ["Veg Pulao", 199],
    ["Kashmiri Pulao", 219], ["Peas Pulao", 199], ["Jeera Ajwain Fried Rice", 159], ["Kaju Marathi Rice", 219],
  ]],
  ["Daal Wale", [
    ["Daal Fry – Full", [119, 99]], ["Daal Makhani", [129, 99]], ["Daal Bukhara", [139, 99]],
    ["Daal Palak", [129, 99]], ["Daal Kolhapuri", [139, 99]], ["Daal Punjabi", [149, 99]],
    ["Garlic Butter Daal", [149, 109]], ["Khatti Daal Fry", [129, 99]], ["South Indian Daal", [109, 89]],
    ["Akshaya Special Mix Daal – Ghee Tadka", [149, 109]],
  ]],
  ["Paneer Specials", [
    ["Paneer Curry 10pcs", 199], ["Paneer Masala 10pcs", 219], ["Paneer Butter Masala 9pcs", 219],
    ["Paneer Vurji Tori", 229], ["Paneer Tikka Masala 8pcs", 249], ["Kaju Paneer 8pcs", 259],
    ["Paneer Kohlapuri 10pcs", 259], ["Paneer Dopyaza 10pcs", 249], ["Paneer Spicy Chilli 8pcs", 269],
    ["Paneer Kofta", 269], ["Afghani Paneer 8pcs", 259], ["Paneer Kadhai 8pcs", 249],
    ["Paneer Drum Stick 6pcs", 299], ["Paneer Kaju Varta", 299], ["Palak Paneer 8pcs", 239],
  ]],
  ["Starters – Non-Vegetarian", [
    ["Chicken 65 10pc", 199], ["Chicken Lollipop 5pc", 249], ["Chicken Chilli 10pc", 249],
    ["Dragon Chicken 12pc", 249], ["Chicken Wings 4pc", 259], ["Fish Fry 3pc", 199],
    ["Apollo Fish 65 10pc", 259], ["Fish Finger 8pcs", 269], ["Prawns Fry 10pcs", 299],
    ["Tiger Prawns Fry 8pcs", 329], ["Tiger Prawns Pakoda 8pcs", 349],
    ["Chicken Crispy Pakoda 12pcs", 249], ["Tiger Prawns Chilli 8pcs", 349],
    ["Chilika Special Prawns Pakoda 6pcs", 349],
  ]],
  ["Soups – Non-Vegetarian", [
    ["Chicken Clear Soup", 69], ["Chicken Hot & Sour Soup", 79], ["Chicken Manchow Soup", 99],
    ["Chicken Lemon Coriander Soup", 89],
  ]],
  ["Chinese – Non-Vegetarian", [
    ["Egg Fried Rice", 159], ["Chicken Fried Rice", 189], ["Schezwan Fried Rice", 179],
    ["Chicken Hakka Noodles – Full", 149], ["Chicken Atta Noodles", 199],
    ["Chicken Schezwan Noodles", 209], ["Chilli Chicken Spicy 8pcs", 259],
    ["Hot Garlic Chicken 10pcs", 249], ["Crispy Dragon Chicken 12pcs", 249],
  ]],
  ["Rice & Noodles – Non-Vegetarian", [
    ["Egg Fried Rice", 149], ["Chicken Special Fried Rice", 209], ["Schezwan Chicken Fried Rice", 199],
  ]],
  ["I Love Chicken", [
    ["Chicken Curry 6pcs", 159], ["Chicken Kassa 6pcs", 169], ["Chicken Butter Masala 6pcs", 179],
    ["Chicken Tikka Masala 8pcs", 219], ["Afghani Chicken 6pcs", 249], ["Amritsari Chicken 8pcs", 259],
    ["Kadhai Chicken 8pcs", 259], ["Punjabi Chicken 10pcs", 259], ["Chicken Mughlai 6pcs – Spl.", 179],
    ["Chicken Murgh Masala 6pcs", 239], ["Chicken Korma 6pcs", 179], ["Chicken Ghee Wala 6pcs", 249],
  ]],
  ["I Like Mutton", [
    ["Mutton Curry 5pcs", 259], ["Mutton Kassa 5pcs", 269], ["Mutton Masala 6pcs", 269],
    ["Mutton Rogan Josh 6pcs", 299], ["Mutton Handi 8pcs", 399], ["Mutton Kadhai 6pcs", 299],
    ["Mutton Keema 8pcs", 299], ["Mutton Mughlai 5pcs", 319], ["Mutton Nalli Masala 2pcs", 349],
  ]],
  ["Fish & Prawns", [
    ["Fish Curry 3pcs", 199], ["Fish Masala 3pcs", 199], ["Fish Besar 3pcs", 209], ["Fish Fry 3pcs", 199],
    ["Fish Mustard 2pc", 209], ["Fish Chilli Spl. 4pcs", 219], ["Prawns Fry 6/9", [199, 299]],
    ["Prawns Masala 6/9", [209, 309]], ["Prawns Besar 6/9", [209, 309]],
    ["Garlic Prawns Masala 6/10pcs", [219, 319]], ["Andhra Prawns Kora 6/10pcs", [219, 319]],
    ["Garlic Butter Prawns 8/12pcs", [239, 339]], ["Bengali Prawns Curry 8/12pcs", [239, 299]],
    ["Schezwan Prawns 6/10pcs", [249, 299]], ["Chili Garlic Prawns 6/10", [259, 299]],
  ]],
  ["Tandoori Specials – Chicken & Mutton", [
    ["Chicken Reshmi Kabab – 10pcs", 299], ["Chicken Hariyali Kabab – 10pcs", 299],
    ["Chicken Malai Kabab – 10pcs", 349], ["Chicken Tangdi Kabab – 4pcs", 399],
    ["Chicken Tandoori Wings – 5pcs", 349], ["Chicken Kalmi Kabab – 10pcs", 299],
    ["Chicken Seekh Kabab – 10pcs", 249], ["Mutton Seekh Kabab – 6pcs", 399],
    ["Mutton Hariyali Kabab – 6pcs", 399],
  ]],
  ["Tandoori Specials – Paneer", [
    ["Paneer Tikka – 8pcs", 249], ["Achari Paneer Tikka – 8pcs", 299],
    ["Hariyali Paneer Tikka – 8pcs", 309], ["Afghani Paneer Tikka – 8pcs", 309],
  ]],
  ["Tandoori Specials – Seafood", [
    ["Apollo Fish Tikka – 15pcs", 299], ["Amritsari Fish Tikka – 5pcs", 329], ["Prawns Tikka – 10pcs", 399],
    ["Achari Prawns Tikka – 10pcs", 379], ["Hariyali Prawns Tikka – 8pcs", 399],
  ]],
  ["Chief Special – Signature Dishes", [
    ["Special Masala Papad", 149], ["Special White Chickpeas Boiled Chat", 149],
    ["Special Country Chicken", 399], ["Special Kadaknath Chicken", 399], ["Special Tittar Masala", 399],
    ["Pamphlet Fish", null], ["Crab Masala / Besar / Fry / Sour", 249], ["Tiger Prawns Special", 299],
    ["Apollo Fish", 199], ["Tona Fish", 299], ["Loose Prawns", 349], ["Leaf Fish Fry", 349], ["King Fish Tikka", 599],
  ]],
  ["Biryani – From the Original Menu", [
    ["Chicken Dum Biryani – Half / Full (2/4pcs)", [159, 259]],
    ["Spl. Chicken Dum Biryani – Half / Full (2/4pcs)", [169, 269]],
    ["Chicken Fry Biryani – Half / Full (4/5pcs)", [169, 279]],
    ["Gheewala Chicken Biryani – Half / Full (3/5pcs)", [179, 279]],
    ["Achari Chicken Biryani – Half / Full (4/5pcs)", [169, 269]],
    ["Chicken Lollipop Biryani – Half / Full (2/3pcs)", [169, 269]],
    ["Spl. Chicken Polau – Half / Full (2/4pcs)", [169, 269]],
    ["Chicken Tikka Biryani – Half / Full (3/5pcs)", [199, 299]],
    ["Chicken 65 Biryani – Half / Full (4/6pcs)", [189, 289]],
    ["Spl. Chicken Handi Biryani – Half / Full (3/5pcs)", [229, 329]],
    ["Mutton Biryani – Half / Full / Special (3/5pcs)", [219, 319]],
    ["Mutton Pulao – Half / Full (3/5pcs)", [249, 349]],
    ["Mutton Dum Biryani – Half / Full (2/4pcs)", [249, 349]],
    ["Mutton Fry Biryani – Half / Full (2/4pcs)", [299, 399]],
    ["Mutton Handi Biryani – Half / Full (4/6pcs)", [349, 449]],
    ["Mutton Nalli Gosht Biryani – Half / Full (1/2pcs)", [259, 359]],
  ]],
  ["Bamboo & Handi Specials", [
    ["Potlam Biryani", 399], ["Bamboo Chicken Biryani", 219], ["Bamboo Mutton Biryani", 299],
    ["Bamboo Mutton – 6pcs", 319], ["Bamboo Chicken – 8pcs", 249], ["Bamboo Deshi Chicken", 399],
    ["Deshi Chicken – 4pcs", 249], ["Handi Chicken Biryani", 219], ["Handi Mutton Biryani – 2pcs", 299],
    ["Handi Chicken – 8pcs", 219], ["Handi Mutton – 6pcs", 299], ["Handi Deshi Chicken – 6pcs", 299],
    ["Tittar Fry – 1pc", 149], ["Chicken Butta Biryani – 3pcs", 299],
  ]],
  ["Juices & Beverages", [
    ["Akshaya Juice", 59], ["Akshaya Special Juice", 99], ["Diet Coke Masala Soda", null],
  ]],
];

export const menuSections = sections.map(([category, entries]) => ({
  category,
  items: entries.map(([name, value], index) => ({
    id: `${category}-${index}-${name}`.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    name,
    prices: value === null ? [] : Array.isArray(value) ? value : [value],
  })),
}));
