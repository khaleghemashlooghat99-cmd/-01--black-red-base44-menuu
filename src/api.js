import { faker } from '@faker-js/faker';

const categories = [
  "pizza",
  "coffee",
  "burgers",
  "milkshakes",
  "desserts",
  "salads"
];

const menuItems = [];

for (let i = 0; i < 20; i++) {
  const category = faker.helpers.arrayElement(categories);
  menuItems.push({
    id: faker.string.uuid(),
    name: faker.commerce.productName(),
    description: faker.commerce.productDescription(),
    price: parseFloat(faker.commerce.price()),
    category: category,
    image_url: faker.image.urlLoremFlickr({ category: 'food', width: 128, height: 128 }),
    is_popular: faker.datatype.boolean(),
    ingredients: faker.lorem.words(5).split(' '),
    created_date: faker.date.past(),
  });
}

export const MenuItem = {
  filter: async (filters, sort) => {
    let results = [...menuItems];
    if (filters.category) {
      results = results.filter(item => item.category === filters.category);
    }
    if (sort === '-created_date') {
      results.sort((a, b) => b.created_date - a.created_date);
    }
    return new Promise(resolve => setTimeout(() => resolve(results), 500));
  }
};
