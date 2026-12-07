import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import SectionHeading from '@/components/ui/SectionHeading';
import type { HomeData } from '@/types/store';

type InfoPageKind = 'about' | 'contact' | 'faq';

const copy = {
   about: {
      eyebrow: 'Our story',
      title: ['Time, chosen', 'with intention'],
      intro: 'Chrono is a considered edit of watches made to be worn, kept and passed on. We bring together enduring design and dependable craftsmanship for the moments that matter.',
      sections: [
         {
            title: 'A thoughtful collection',
            body: 'From everyday essentials to distinctive mechanical pieces, each watch in our collection is selected for its design, quality and lasting appeal.',
         },
         {
            title: 'Made for your moments',
            body: 'A watch marks more than the hour. It accompanies new beginnings, well-earned milestones and the quiet routines that make a life. We are here to help you find the right one.',
         },
         {
            title: 'Our promise',
            body: 'We make discovering your next timepiece simple, with clear product details, attentive support and a collection chosen to stand the test of time.',
         },
      ],
   },
   contact: {
      eyebrow: 'We are here to help',
      title: ['A little help,', 'right on time'],
      intro: 'Questions about a watch, an order or finding the right fit? Our customer care team would be happy to help.',
      sections: [
         {
            title: 'Customer care',
            body: 'Email us at hello@chrono.com and include your order number if you are asking about an existing purchase. We aim to reply within two business days.',
         },
         {
            title: 'Product advice',
            body: 'Tell us what you are looking for, how you plan to wear it and any questions you have. We will help you compare styles and find a timepiece that feels right.',
         },
         {
            title: 'Order support',
            body: 'For delivery or order updates, have your confirmation number ready so we can assist you as quickly as possible.',
         },
      ],
   },
   faq: {
      eyebrow: 'The details',
      title: ['Frequently', 'asked questions'],
      intro: 'A few helpful answers to make choosing and caring for your next watch easier.',
      sections: [
         {
            title: 'How do I choose the right watch?',
            body: 'Start with how you will wear it. Consider the case size, strap, movement and features you value. Each product page includes details to help you compare.',
         },
         {
            title: 'How should I care for my watch?',
            body: 'Keep your watch away from strong impacts, magnets and extreme temperatures. Water resistance varies by model, so check the product specifications before exposing it to water.',
         },
         {
            title: 'Can I change or cancel an order?',
            body: 'Contact customer care as soon as possible with your order number. We will let you know what options are available based on the order status.',
         },
         {
            title: 'When will I receive a reply?',
            body: 'Our customer care team aims to respond to messages within two business days.',
         },
      ],
   },
} satisfies Record<
   InfoPageKind,
   { eyebrow: string; title: readonly string[]; intro: string; sections: { title: string; body: string }[] }
>;

const InfoPage = ({ kind, home }: { kind: InfoPageKind; home: HomeData }) => {
   const content = copy[kind];
   return (
      <main className='mx-auto min-h-screen max-w-[1440px] bg-[#fafafa] px-4 text-black dark:bg-neutral-900 dark:text-neutral-100 md:px-[5%]'>
         <Header />
         <section className='py-12 md:py-16'>
            <p className='text-center text-xs uppercase tracking-[0.25em] text-black/55 dark:text-white/55'>
               {content.eyebrow}
            </p>
            <SectionHeading>
               <span>
                  {content.title[0]}
                  <br />
                  {content.title[1]}
               </span>
            </SectionHeading>
            <p className='mx-auto mt-6 max-w-2xl text-center text-sm leading-7 text-black/60 dark:text-white/60'>
               {content.intro}
            </p>
            <div className='mx-auto mt-14 grid max-w-5xl gap-4 md:grid-cols-2'>
               {content.sections.map((section, index) => (
                  <article
                     key={section.title}
                     className={`border-t border-black/15 py-6 dark:border-white/20 ${kind === 'about' && index === 2 ? 'md:col-span-2' : ''}`}
                  >
                     <p className='font-serif text-xl'>{section.title}</p>
                     <p className='mt-3 max-w-prose text-sm leading-7 text-black/60 dark:text-white/60'>
                        {section.body}
                     </p>
                  </article>
               ))}
            </div>
         </section>
         <Footer columns={home.footerColumns} />
      </main>
   );
};

export default InfoPage;
