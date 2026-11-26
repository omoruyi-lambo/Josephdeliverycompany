import ServicePageTemplate from '../../components/ServicePageTemplate';

export default function FreightPage() {
  return (
    <ServicePageTemplate
      title="Sea Shipping"
      eyebrowLabel="Ocean Freight"
      heroDesc="Cost-effective ocean freight solutions for large shipments, containers and international commercial cargo."
      imgSrc="https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1400&q=80"
      imgAlt="Container cargo ship travelling across the open sea"
      price="Custom Quote"
      deliveryTime="Flexible — Based on Route"
      metaDesc="Cost-effective sea shipping and ocean freight for large shipments, containers and international commercial cargo."
      features={[
        { icon: 'fa-solid fa-ship', title: 'Full Container Load (FCL)', desc: 'Dedicated 20ft or 40ft container for your cargo, ensuring secure and isolated transit.' },
        { icon: 'fa-solid fa-boxes-stacked', title: 'Less than Container Load (LCL)', desc: 'Share container space with other shippers — ideal for smaller commercial volumes.' },
        { icon: 'fa-solid fa-pallet', title: 'Pallet & Container Handling', desc: 'ISO container and standard pallet handling for structured loading and safe ocean transit.' },
        { icon: 'fa-solid fa-user-tie', title: 'Dedicated Account Manager', desc: 'A named contact manages your freight movements from booking to proof of delivery.' },
        { icon: 'fa-solid fa-warehouse', title: 'Port Warehousing', desc: 'Short and long-term storage at port facilities with inventory management available.' },
        { icon: 'fa-solid fa-file-invoice', title: 'Full Customs Clearance', desc: 'Import and export documentation, bills of lading and regulatory compliance managed for you.' },
      ]}
      steps={[
        { n: '01', title: 'Request a Quote', desc: 'Provide cargo dimensions, weight, origin port, and destination port for a tailored rate.' },
        { n: '02', title: 'Confirm Booking', desc: 'Your account manager confirms the vessel schedule, container type, and documentation requirements.' },
        { n: '03', title: 'Loading & Departure', desc: 'Cargo is loaded at origin port and departs on the confirmed vessel schedule.' },
        { n: '04', title: 'Delivery & POD', desc: 'Cargo is cleared at destination port and delivered with a signed proof of delivery.' },
      ]}
      faqs={[
        { q: 'Is there a minimum size for sea shipping?', a: 'Sea shipping is best suited for large shipments, full or part container loads. For smaller or lighter cargo, see our Land or Air Shipping services.' },
        { q: 'Can you handle hazardous or temperature-sensitive cargo?', a: 'Yes, with prior arrangement. Hazardous materials require IMDG documentation. Reefer containers are available for temperature-sensitive cargo.' },
        { q: 'How long does international sea freight take?', a: 'Transit times depend on the origin and destination ports. Typical routes range from 7 to 35 days. Your account manager will provide a confirmed schedule at booking.' },
        { q: 'Do you manage customs clearance at the destination?', a: 'Yes. We handle import documentation, bill of lading, and destination customs clearance as part of the full-service option.' },
      ]}
    />
  );
}
