import { Phone, Mail, MapPin } from 'lucide-react';
import Faq from '../components/Faq';
import ContactForm from '../components/ContactForm';
import TrustedOrganizations from '../components/TrustedOrganizations';
import { trackPhoneClick, trackWhatsAppClick } from '../utils/analytics';

const WhatsAppIcon = ({ size = 24, color = "#25D366" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

export default function ContactPage() {
    return (
        <div className="page-container">
            <div className="container">
                <h1 className="section-title">צור קשר</h1>

                {/* Contact Form - First */}
                <ContactForm />

                {/* Trusted Organizations - Second */}
                <TrustedOrganizations />

                {/* Contact Details - Third */}
                <div className="contact-info-section card">
                    <h2>פרטי התקשרות</h2>
                    <div className="contact-methods">
                        <div className="method">
                            <Phone size={24} color="var(--color-primary-blue)" />
                            <div>
                                
                                <a href="tel:073-729-66-99" onClick={() => trackPhoneClick('contact_page')}>073-729-66-99</a>
                            </div>
                        </div>
                        <div className="method">
                            <WhatsAppIcon size={24} />
                            <div>
                                
                                <a href="https://wa.me/972526316060" target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsAppClick('contact_page')}>052-631-60-60</a>
                            </div>
                        </div>
                        <div className="method">
                            <Mail size={24} color="var(--color-primary-blue)" />
                            <div>
                                
                                <a href="mailto:office@improve-movement.co.il">office@improve-movement.co.il</a>
                            </div>
                        </div>
                        <div className="method">
                            <MapPin size={24} color="var(--color-primary-blue)" />
                            <div>
                                <strong>אזור שירות:</strong>
                                <span>כל רחבי הארץ</span>
                            </div>
                        </div>
                    </div>
                    <p className="hours-text">
                        שעות פעילות המוקד: א'-ה' 10:00-17:00
                    </p>
                </div>
            </div>

            <Faq />

            <style>{`
        .page-container {
          padding-top: 1rem;
          padding-bottom: 0;
        }

        .contact-info-section {
          background: white;
          padding: 1.5rem;
          border-radius: 1.5rem;
        }

        .contact-info-section h2 {
          color: var(--color-accent);
          font-size: 1.3rem;
          margin-bottom: 1.25rem;
          text-align: center;
        }

        .contact-methods {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .method {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 0.95rem;
          padding: 0.75rem 1rem;
          background: var(--color-bg-body);
          border-radius: 1rem;
        }

        .method svg {
          flex-shrink: 0;
        }

        .method a, .method span {
          color: var(--color-primary);
          font-weight: 500;
        }

        .hours-text {
          margin-top: 1.25rem;
          text-align: center;
          color: var(--color-text-muted);
          font-size: 0.9rem;
        }

        @media (min-width: 768px) {
          .page-container {
            padding-top: 2rem;
            padding-bottom: 4rem;
          }

          .contact-info-section {
            padding: 2.5rem;
            border-radius: 2rem;
            max-width: 700px;
            margin: 0 auto;
          }

          .contact-info-section h2 {
            font-size: 1.6rem;
            margin-bottom: 1.5rem;
          }

          .contact-methods {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 1.25rem;
          }

          .method {
            font-size: 1rem;
            padding: 1rem 1.25rem;
          }

          .hours-text {
            margin-top: 1.5rem;
            font-size: 1rem;
          }
        }
      `}</style>
        </div>
    );
}
