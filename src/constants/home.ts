export const homeContent = {
   hero: {
      title: ['Crafting Time,', 'Defining Moments'],
      quote: "I couldn't be happier with my new watch. The craftsmanship is impeccable, and every detail reflects quality.",
      featuredEyebrow: "Men's Watches",
      featuredTitle: ['Trending Watch', 'Collection'],
      cta: 'Shop Now',
   },
   latest: { title: ['Introducing Our', 'Latest Addition'], cta: 'View All Product' },
   story: {
      title: ['Define Time', 'with Moments'],
      eyebrow: "Explore what's in store for you this week!",
      description: 'Explore a curated selection of timeless designs crafted with precision and elegance.',
      cta: 'Discover Product',
   },
   brands: { title: ['Check Out Our', "Shop's Brands"], items: ['Rolex', 'Omega Sense', 'Strata Pro', 'Lumina Core'] },
   detail: {
      title: ['Here is our Single', 'Product Details'],
      brand: 'Omega Sense',
      rating: 'Total Ratings (5.00)',
      price: '$189.00',
      oldPrice: '$183.00',
      description:
         'Dive into a world where cutting-edge technology fuses with classic design. Our smart and traditional watches are designed to keep you on time and in style.',
   },
   newsletter: {
      title: ['Subscribe to', 'our newsletter'],
      description:
         'Dive into a world where cutting-edge technology fuses with classic design. Our smart and traditional watches are designed to keep you on time and in style.',
      placeholder: 'Enter your e-mail',
      cta: 'Subscribe Now',
   },
   products: [
      { name: 'Astra Watch', price: '$168.000', oldPrice: '$180.000', schemaPrice: '168000', brand: 'Chrono' },
      { name: 'Amazfit GTR 4', price: '$174.000', oldPrice: '$198.000', schemaPrice: '174000', brand: 'Amazfit' },
      { name: 'Fossil Gen 6', price: '$136.000', oldPrice: '$149.000', schemaPrice: '136000', brand: 'Fossil' },
   ] satisfies { name: string; price: string; oldPrice: string; schemaPrice: string; brand: string }[],
   footerColumns: [
      { title: 'Shop', links: ['Watch', 'Purchase'] },
      { title: 'Customer Services', links: ['About Us', 'Contact Us', 'FAQs', 'User Account', 'Privacy Policy'] },
      { title: 'Style Tips', links: ['Articles', 'Style Guides', 'Inspiration'] },
      { title: 'Links', links: ['Contact Us', 'Payment Options', 'Shopping Services'] },
   ],
} as const;
