import ServicePageTemplate from '../../components/ServicePageTemplate';

export default function ExpressPage() {
  return (
    <ServicePageTemplate
      title="Air Shipping"
      eyebrowLabel="International Air Freight"
      heroDesc="Fast international air freight solutions for time-sensitive shipments, commercial goods and important deliveries."
      imgSrc="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1400&q=80"
      imgAlt="Cargo aircraft on the tarmac at an international airport"
      price="From $35"
      deliveryTime="1–3 Business Days"
      metaDesc="Fast international air freight for time-sensitive shipments and commercial goods. Real-time tracking, SMS alerts, and proof of delivery."
      features={[
        { icon: 'fa-solid fa-plane-departure', title: 'International Air Freight', desc: 'Scheduled and charter air services to domestic and international destinations.' },
        { icon: 'fa-solid fa-bolt', title: 'Time-Sensitive Delivery', desc: 'Ideal for urgent shipments, commercial goods and important deliveries with tight deadlines.' },
        { icon: 'fa-solid fa-location-dot', title: 'Real-Time Tracking', desc: 'Follow your shipment at every stage from pickup to final delivery.' },
        { icon: 'fa-solid fa-bell', title: 'SMS & Email Alerts', desc: 'Automatic notifications when your shipment is dispatched, in transit, and delivered.' },
        { icon: 'fa-solid fa-shield-halved', title: 'Included Insurance', desc: 'Basic coverage up to $500 included. Extended cover available on request.' },
        { icon: 'fa-solid fa-headset', title: '24/7 Priority Support', desc: 'Air freight customers get priority access to our logistics team at any time.' },
      ]}
      steps={[
        { n: '01', title: 'Book Your Shipment', desc: 'Place your booking online or by phone. We confirm routing, flight schedule and documentation requirements.' },
        { n: '02', title: 'Collection & Dispatch', desc: 'A dedicated courier collects from your address and delivers to the departure terminal.' },
        { n: '03', title: 'Air Transit', desc: 'Your shipment travels on a scheduled or charter flight with live tracking updates.' },
        { n: '04', title: 'Delivered', desc: 'Shipment is cleared and delivered to the recipient with proof of delivery confirmation.' },
      ]}
      faqs={[
        { q: 'What is the weight limit for air shipping?', a: 'Air freight handles shipments up to 500 kg per booking. For heavier or bulk loads please see our Sea Shipping service.' },
        { q: 'Which international destinations are covered?', a: 'We operate air freight routes across Africa, Europe, North America and Asia. Contact us for a full destination list and current schedules.' },
        { q: 'What documentation is required for international air freight?', a: 'You will need a commercial invoice, packing list and airway bill. We handle customs clearance documentation as part of the service.' },
        { q: 'Can I change the delivery address after booking?', a: 'Address changes are accepted up to 2 hours after booking is confirmed, subject to a $5 amendment fee.' },
      ]}
    />
  );
}
