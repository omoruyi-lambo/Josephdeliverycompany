import ServicePageTemplate from '../../components/ServicePageTemplate';

export default function DomesticPage() {
  return (
    <ServicePageTemplate
      title="Land Shipping"
      eyebrowLabel="Road Transportation"
      heroDesc="Reliable road transportation for domestic and cross-border deliveries, including parcels, commercial goods and large cargo."
      imgSrc="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1400&q=80"
      imgAlt="Modern logistics truck transporting cargo on a highway"
      price="From $15"
      deliveryTime="3–5 Business Days"
      metaDesc="Reliable land shipping and road transportation for domestic and cross-border deliveries. Tracked parcels, proof of delivery, up to 70 kg."
      features={[
        { icon: 'fa-solid fa-map-location-dot', title: 'Nationwide Coverage', desc: 'Every local government area in all 36 states and the FCT, plus cross-border routes.' },
        { icon: 'fa-solid fa-magnifying-glass-location', title: 'Online Tracking', desc: "Track your parcel's journey at every road checkpoint in real time." },
        { icon: 'fa-solid fa-file-signature', title: 'Proof of Delivery', desc: 'Digital confirmation with recipient signature stored on your account.' },
        { icon: 'fa-solid fa-weight-scale', title: 'Up to 70 kg', desc: 'Standard land service handles parcels up to 70 kg per shipment.' },
        { icon: 'fa-solid fa-boxes-stacked', title: 'Commercial Goods', desc: 'Suitable for parcels, commercial goods, palletised items and large cargo loads.' },
        { icon: 'fa-solid fa-rotate-right', title: 'Returns Handling', desc: 'Simple returns label generation for e-commerce and commercial businesses.' },
      ]}
      steps={[
        { n: '01', title: 'Book & Pack', desc: 'Place your order online and pack your item securely. We send a booking confirmation instantly.' },
        { n: '02', title: 'We Collect', desc: 'A Josephdeliverycompany courier collects from your door or you drop off at a depot.' },
        { n: '03', title: 'In Transit', desc: 'Your shipment travels our road network with live tracking updates at every checkpoint.' },
        { n: '04', title: 'Delivered', desc: 'Recipient receives the shipment with a digital proof-of-delivery confirmation.' },
      ]}
      faqs={[
        { q: 'How long does land shipping take?', a: 'Standard road delivery takes 3–5 business days depending on origin and destination. Remote areas may take up to 7 days.' },
        { q: 'Can I ship commercial goods and large cargo?', a: 'Yes. Our land shipping service accommodates parcels, commercial goods and large cargo. Contact us for oversized items or dedicated vehicle requirements.' },
        { q: 'Are there items I cannot ship by road?', a: 'Prohibited items include hazardous materials, perishable goods without prior arrangement, and live animals. Contact us for a full restricted items list.' },
        { q: 'Can I ship multiple parcels in one booking?', a: 'Yes. You can add up to 10 parcels to a single booking. Each parcel is tracked individually.' },
      ]}
    />
  );
}
