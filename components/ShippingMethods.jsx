/**
 * ShippingMethods
 * "Shipping Solutions Across Every Route" section — Land, Air, Sea.
 * Placed on the homepage between <Services /> and <HowItWorks />.
 *
 * Images — Unsplash (free for commercial use, no attribution required):
 *   Land: photo-1601584115197-04ecc0da31d7  logistics truck on highway
 *   Air:  photo-1436491865332-7a61a109cc05  cargo aircraft at airport
 *   Sea:  photo-1494412574643-ff11b0a5c1c3  container ship at sea
 */
import Link from 'next/link';

const METHODS = [
  {
    label: 'Land Shipping',
    icon: 'fa-solid fa-truck',
    description:
      'Reliable road transportation for domestic and cross-border deliveries, including parcels, commercial goods and large cargo.',
    href: '/services/domestic',
    img: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=900&q=80',
    alt: 'Modern logistics truck transporting cargo on a highway',
  },
  {
    label: 'Air Shipping',
    icon: 'fa-solid fa-plane-departure',
    description:
      'Fast international air freight solutions for time-sensitive shipments, commercial goods and important deliveries.',
    href: '/services/express',
    img: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=900&q=80',
    alt: 'Cargo aircraft on the tarmac at an international airport',
  },
  {
    label: 'Sea Shipping',
    icon: 'fa-solid fa-ship',
    description:
      'Cost-effective ocean freight solutions for large shipments, containers and international commercial cargo.',
    href: '/services/freight',
    img: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=900&q=80',
    alt: 'Container cargo ship travelling across the open sea',
  },
];

export default function ShippingMethods() {
  return (
    <section
      style={{
        backgroundColor: '#f4f5f7',
        padding: '80px 0',
        borderBottom: '1px solid #e2e6ea',
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>

        {/* ── Section header ── */}
        <div style={{ marginBottom: '52px', maxWidth: '680px' }}>
          <p style={{
            fontSize: '11px',
            fontWeight: 700,
            letterSpacing: '2.5px',
            textTransform: 'uppercase',
            color: '#c0392b',
            marginBottom: '10px',
          }}>
            Shipping Methods
          </p>
          <h2 style={{
            fontSize: 'clamp(22px, 2.8vw, 34px)',
            fontWeight: 700,
            color: '#0a1f3c',
            letterSpacing: '-0.3px',
            lineHeight: 1.15,
            marginBottom: '14px',
          }}>
            Shipping Solutions Across Every Route
          </h2>
          <p style={{
            fontSize: '15px',
            color: '#4a5568',
            lineHeight: 1.65,
          }}>
            Whether by land, air or sea, we provide reliable transportation
            solutions to move your shipments wherever they need to go.
          </p>
        </div>

        {/* ── Cards ── */}
        <div
          className="sm-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '24px',
          }}
        >
          {METHODS.map((m) => (
            <div
              key={m.label}
              className="sm-card"
              style={{
                backgroundColor: '#ffffff',
                border: '1px solid #e2e6ea',
                borderRadius: '4px',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              {/* Image */}
              <div
                style={{
                  position: 'relative',
                  height: '220px',
                  overflow: 'hidden',
                  backgroundColor: '#0a1f3c',
                  flexShrink: 0,
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={m.img}
                  alt={m.alt}
                  loading="lazy"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center',
                    display: 'block',
                  }}
                />
                {/* Subtle navy overlay */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundColor: 'rgba(10, 31, 60, 0.22)',
                    pointerEvents: 'none',
                  }}
                />
                {/* Method label chip */}
                <div style={{
                  position: 'absolute',
                  bottom: '14px',
                  left: '16px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '7px',
                  backgroundColor: '#0a1f3c',
                  color: '#ffffff',
                  fontSize: '11px',
                  fontWeight: 700,
                  letterSpacing: '1.2px',
                  textTransform: 'uppercase',
                  padding: '5px 11px',
                  borderRadius: '2px',
                }}>
                  <i className={m.icon} style={{ fontSize: '11px', color: '#c0392b' }} />
                  {m.label}
                </div>
              </div>

              {/* Body */}
              <div style={{
                padding: '24px 24px 26px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                flex: 1,
              }}>
                <p style={{
                  fontSize: '13.5px',
                  color: '#4a5568',
                  lineHeight: 1.65,
                  flex: 1,
                }}>
                  {m.description}
                </p>

                <div style={{
                  borderTop: '1px solid #f0f0f0',
                  paddingTop: '14px',
                  marginTop: 'auto',
                }}>
                  <Link
                    href={m.href}
                    className="sm-link"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontSize: '13px',
                      fontWeight: 600,
                      color: '#0a1f3c',
                      textDecoration: 'none',
                    }}
                  >
                    View service
                    <i
                      className="fa-solid fa-arrow-right"
                      style={{ fontSize: '11px' }}
                    />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .sm-card:hover {
          box-shadow: 0 4px 18px rgba(10, 31, 60, 0.10);
        }
        .sm-link:hover {
          color: #c0392b !important;
        }
        @media (max-width: 1024px) {
          .sm-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 600px) {
          .sm-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
