import { FormEvent, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronDown,
  Clock3,
  Compass,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Plane,
  ShieldCheck,
  Sparkles,
  Star,
  Ticket,
  X,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';

const WHATSAPP_URL = 'https://wa.me/244947617051?text=Ol%C3%A1%2C%20gostaria%20de%20obter%20mais%20informa%C3%A7%C3%B5es%20acerca%20dos%20vossos%20servi%C3%A7os.';
const WHATSAPP_LABEL = 'Olá, gostaria de obter mais informações acerca dos vossos serviços.';

const navItems = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre nós', href: '#sobre' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Destinos', href: '#destinos' },
  { label: 'Contactos', href: '#contactos' },
];

const services = [
  {
    icon: Ticket,
    number: '01',
    title: 'Orientação de viagens',
    text: 'Ajudamos a organizar cada etapa da sua viagem com informação clara e acompanhamento próximo.',
  },
  {
    icon: Plane,
    number: '02',
    title: 'Reservas de viagens',
    text: 'Encontre a melhor forma de planear o seu percurso, com apoio na escolha das opções adequadas.',
  },
  {
    icon: Sparkles,
    number: '03',
    title: 'Alojamento e experiências',
    text: 'Apoiamos a procura de alojamento e de experiências que tornam cada destino mais especial.',
  },
  {
    icon: ShieldCheck,
    number: '04',
    title: 'Acompanhamento ao cliente',
    text: 'Conte com comunicação directa antes, durante e depois da organização da sua viagem.',
  },
];

const destinations = [
  {
    name: 'Luanda',
    country: 'Angola',
    image: 'https://images.pexels.com/photos/7909269/pexels-photo-7909269.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'A energia da capital e a beleza da sua baía.',
  },
  {
    name: 'Lisboa',
    country: 'Portugal',
    image: 'https://images.pexels.com/photos/33659330/pexels-photo-33659330.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'História, luz e novas possibilidades à beira do Tejo.',
  },
  {
    name: 'Cidade do Cabo',
    country: 'África do Sul',
    image: 'https://images.pexels.com/photos/36597753/pexels-photo-36597753.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'Paisagens marcantes entre a montanha e o oceano.',
  },
];

const benefits = [
  'Atendimento personalizado e próximo',
  'Orientação clara para cada decisão',
  'Comunicação directa com a nossa equipa',
  'Acompanhamento pensado para si',
];

type FormValues = {
  full_name: string;
  email: string;
  phone: string;
  preferred_date: string;
  service: string;
  message: string;
};

const initialForm: FormValues = {
  full_name: '',
  email: '',
  phone: '',
  preferred_date: '',
  service: '',
  message: '',
};

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formValues, setFormValues] = useState<FormValues>(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const updateFormValue = (field: keyof FormValues, value: string) => {
    setFormValues((current) => ({ ...current, [field]: value }));
    if (formStatus !== 'idle') {
      setFormStatus('idle');
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setFormStatus('idle');

    const { error } = await supabase.from('appointment_requests').insert({
      full_name: formValues.full_name.trim(),
      email: formValues.email.trim(),
      phone: formValues.phone.trim(),
      preferred_date: formValues.preferred_date || null,
      service: formValues.service,
      message: formValues.message.trim() || null,
    });

    setIsSubmitting(false);

    if (error) {
      setFormStatus('error');
      return;
    }

    setFormValues(initialForm);
    setFormStatus('success');
  };

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#inicio" onClick={closeMenu} aria-label="MR - Agência de Viagem & Turismo">
            <span className="brand-mark"><img src="/logo_mauro.jpg" alt="Logótipo MR" /></span>
            <span className="brand-copy">
              <strong>MR</strong>
              <span>Agência de Viagem & Turismo</span>
            </span>
          </a>

          <nav className={`main-nav ${isMenuOpen ? 'is-open' : ''}`} aria-label="Navegação principal">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={closeMenu}>{item.label}</a>
            ))}
            <a className="nav-appointment" href="#agendamento" onClick={closeMenu}>Solicitar agendamento</a>
          </nav>

          <div className="header-actions">
            <a className="header-whatsapp" href={WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label="Falar pelo WhatsApp">
              <MessageCircle size={17} strokeWidth={2.2} />
              <span>WhatsApp</span>
            </a>
            <a className="header-appointment" href="#agendamento">Agendar atendimento <ArrowRight size={16} /></a>
            <button className="menu-toggle" type="button" aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={isMenuOpen} onClick={() => setIsMenuOpen((open) => !open)}>
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-image" aria-hidden="true" />
          <div className="hero-overlay" />
          <div className="container hero-content">
            <div className="eyebrow light-eyebrow"><span /> A sua viagem começa aqui</div>
            <h1>Descubra o mundo.<br /><em>Viaje com confiança.</em></h1>
            <p className="hero-text">A MR - Agência de Viagem & Turismo está ao seu lado para tornar cada viagem numa experiência mais simples, confortável e inesquecível.</p>
            <div className="hero-actions">
              <a className="button button-gold" href="#agendamento">Solicitar agendamento <ArrowRight size={18} /></a>
              <a className="button button-outline-light" href={WHATSAPP_URL} target="_blank" rel="noreferrer"><MessageCircle size={18} /> Falar pelo WhatsApp</a>
            </div>
            <div className="hero-trust">
              <div className="trust-avatars"><span>MR</span><span>+</span><span>AO</span></div>
              <span>Atendimento próximo para cada percurso</span>
            </div>
          </div>
          <a className="hero-scroll" href="#sobre" aria-label="Descer para a secção Sobre nós"><span>Explorar</span><ArrowDown size={17} /></a>
          <div className="hero-caption"><span>01</span><span className="caption-line" /><span>Viagens com propósito</span></div>
        </section>

        <section className="intro-section section-space" id="sobre">
          <div className="container intro-grid">
            <div className="section-heading intro-heading">
              <div className="eyebrow"><span /> Quem somos</div>
              <h2>Mais do que uma viagem, <em>uma experiência bem acompanhada.</em></h2>
            </div>
            <div className="intro-copy">
              <p className="lead">A MR é uma agência de viagens e turismo orientada para pessoas que valorizam tranquilidade, clareza e atenção em cada detalhe.</p>
              <p>Prestamos apoio na organização das suas viagens, desde a primeira conversa até ao momento em que parte. Ouvimos o que precisa, apresentamos caminhos e ajudamos a tomar decisões com confiança.</p>
              <a className="text-link" href="#agendamento">Fale connosco sobre a sua próxima viagem <ArrowRight size={17} /></a>
            </div>
          </div>
          <div className="container intro-details">
            <div className="detail-card">
              <div className="detail-icon"><Compass size={23} /></div>
              <div><strong>Com orientação</strong><span>Decisões mais simples, do início ao fim.</span></div>
            </div>
            <div className="detail-card">
              <div className="detail-icon"><Clock3 size={23} /></div>
              <div><strong>Com proximidade</strong><span>Comunicação directa quando precisar.</span></div>
            </div>
            <div className="detail-card">
              <div className="detail-icon"><Star size={23} /></div>
              <div><strong>Com cuidado</strong><span>Uma experiência pensada à sua medida.</span></div>
            </div>
          </div>
        </section>

        <section className="services-section section-space" id="servicos">
          <div className="container">
            <div className="section-heading section-heading-row">
              <div>
                <div className="eyebrow"><span /> O que fazemos</div>
                <h2>Serviços para viajar <em>com mais leveza.</em></h2>
              </div>
              <p>Conte com um acompanhamento atento para organizar a sua próxima experiência, seja qual for o destino.</p>
            </div>
            <div className="services-grid">
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <article className="service-card" key={service.number}>
                    <div className="service-card-top"><span className="service-number">{service.number}</span><Icon size={28} strokeWidth={1.6} /></div>
                    <h3>{service.title}</h3>
                    <p>{service.text}</p>
                    <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="service-link">Falar pelo WhatsApp <ArrowUpRightIcon /></a>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="feature-band">
          <div className="container feature-grid">
            <div className="feature-copy">
              <div className="eyebrow light-eyebrow"><span /> O seu próximo capítulo</div>
              <h2>Há um mundo inteiro à sua espera.</h2>
              <p>Partilhe connosco o que imagina. Nós ajudamos a transformar a ideia numa viagem possível, organizada e verdadeiramente sua.</p>
              <a className="button button-white" href="#agendamento">Começar a planear <ArrowRight size={17} /></a>
            </div>
            <div className="feature-visual">
              <img src="https://images.pexels.com/photos/18090300/pexels-photo-18090300.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" alt="Passageiro a observar um avião no aeroporto" />
              <div className="visual-note"><Plane size={17} /><span>Parta com confiança</span></div>
            </div>
          </div>
        </section>

        <section className="destinations-section section-space" id="destinos">
          <div className="container">
            <div className="section-heading section-heading-row destinations-heading">
              <div>
                <div className="eyebrow"><span /> Inspire-se</div>
                <h2>Destinos para <em>novas histórias.</em></h2>
              </div>
              <p>Alguns lugares para começar a imaginar. A sua próxima paragem pode ser onde o seu desejo o levar.</p>
            </div>
            <div className="destinations-grid">
              {destinations.map((destination, index) => (
                <article className={`destination-card destination-${index + 1}`} key={destination.name}>
                  <img src={destination.image} alt={`${destination.name}, ${destination.country}`} />
                  <div className="destination-shade" />
                  <div className="destination-content">
                    <span>{destination.country}</span>
                    <h3>{destination.name}</h3>
                    <p>{destination.description}</p>
                    <a href="#agendamento" aria-label={`Planear viagem para ${destination.name}`}><ArrowRight size={18} /></a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="why-section section-space">
          <div className="container why-grid">
            <div className="why-visual">
              <div className="why-image-main"><img src="https://images.pexels.com/photos/28336303/pexels-photo-28336303.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" alt="Avião a descolar sobre o oceano" /></div>
              <div className="why-stamp"><span>MR</span><small>Viajar<br />com confiança</small></div>
            </div>
            <div className="why-copy">
              <div className="eyebrow"><span /> Porquê escolher a MR</div>
              <h2>O cuidado certo faz <em>toda a diferença.</em></h2>
              <p className="lead">Cada viagem tem uma história diferente. O nosso papel é estar presente para que a sua seja vivida com mais segurança e serenidade.</p>
              <ul className="benefits-list">
                {benefits.map((benefit) => <li key={benefit}><span><Check size={14} strokeWidth={3} /></span>{benefit}</li>)}
              </ul>
              <a className="text-link" href="#agendamento">Conheça a nossa forma de trabalhar <ArrowRight size={17} /></a>
            </div>
          </div>
        </section>

        <section className="appointment-section section-space" id="agendamento">
          <div className="container appointment-grid">
            <div className="appointment-intro">
              <div className="eyebrow light-eyebrow"><span /> Agendamento</div>
              <h2>Vamos começar a <em>planear?</em></h2>
              <p>Preencha o formulário e diga-nos como podemos ajudar. A nossa equipa entrará em contacto consigo para conversar sobre a sua viagem.</p>
              <div className="appointment-contact"><MessageCircle size={20} /><div><span>Prefere falar já?</span><a href={WHATSAPP_URL} target="_blank" rel="noreferrer">Enviar mensagem pelo WhatsApp</a></div></div>
              <div className="appointment-contact"><MapPin size={20} /><div><span>Visite-nos em Luanda</span><strong>Rua Avenida de Portugal, junto ao Edifício Vernon</strong></div></div>
            </div>
            <form className="appointment-form" onSubmit={handleSubmit}>
              <div className="form-title"><span>01</span><div><strong>Solicitar agendamento</strong><small>Respondemos ao seu pedido com atenção.</small></div></div>
              <div className="form-fields">
                <label><span>Nome completo</span><input required type="text" value={formValues.full_name} onChange={(event) => updateFormValue('full_name', event.target.value)} placeholder="Como se chama?" /></label>
                <label><span>Email</span><input required type="email" value={formValues.email} onChange={(event) => updateFormValue('email', event.target.value)} placeholder="O seu email" /></label>
                <label><span>Telefone / WhatsApp</span><input required type="tel" value={formValues.phone} onChange={(event) => updateFormValue('phone', event.target.value)} placeholder="+244 ..." /></label>
                <label><span>Data preferencial <small>(opcional)</small></span><input type="date" min={new Date().toISOString().split('T')[0]} value={formValues.preferred_date} onChange={(event) => updateFormValue('preferred_date', event.target.value)} /></label>
                <label className="field-full"><span>Em que podemos ajudar?</span><div className="select-wrap"><select required value={formValues.service} onChange={(event) => updateFormValue('service', event.target.value)}><option value="" disabled>Escolha uma opção</option><option>Orientação de viagens</option><option>Reservas de viagens</option><option>Alojamento e experiências</option><option>Outro assunto de turismo</option></select><ChevronDown size={17} /></div></label>
                <label className="field-full"><span>Mensagem <small>(opcional)</small></span><textarea rows={3} value={formValues.message} onChange={(event) => updateFormValue('message', event.target.value)} placeholder="Conte-nos um pouco sobre o que procura..." /></label>
              </div>
              {formStatus === 'success' && <div className="form-feedback success"><Check size={17} /> O seu pedido foi enviado. Entraremos em contacto consigo brevemente.</div>}
              {formStatus === 'error' && <div className="form-feedback error"><X size={17} /> Não foi possível enviar o pedido. Tente novamente ou fale connosco pelo WhatsApp.</div>}
              <button className="button button-gold form-submit" type="submit" disabled={isSubmitting}>{isSubmitting ? 'A enviar pedido...' : 'Solicitar agendamento'} <ArrowRight size={18} /></button>
              <p className="form-note">Ao enviar, os seus dados serão utilizados apenas para responder ao seu pedido.</p>
            </form>
          </div>
        </section>

        <section className="contact-section section-space" id="contactos">
          <div className="container contact-grid">
            <div className="contact-heading"><div className="eyebrow"><span /> Contactos</div><h2>Estamos perto para <em>o acompanhar.</em></h2><p>Seja para uma dúvida, uma ideia ou uma viagem já definida, estamos disponíveis para conversar.</p></div>
            <div className="contact-list">
              <a className="contact-item" href={WHATSAPP_URL} target="_blank" rel="noreferrer"><span className="contact-icon"><MessageCircle size={21} /></span><span><small>WhatsApp</small><strong>+244 947 617 051</strong></span><ArrowUpRightIcon /></a>
              <a className="contact-item" href="mailto:mragenciadeviageturismo@gmail.com"><span className="contact-icon"><Mail size={21} /></span><span><small>Email</small><strong>mragenciadeviageturismo@gmail.com</strong></span><ArrowUpRightIcon /></a>
              <div className="contact-item"><span className="contact-icon"><MapPin size={21} /></span><span><small>Localização</small><strong>Rua Avenida de Portugal, Luanda</strong></span></div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-main">
          <div className="footer-brand"><a className="brand footer-brand-link" href="#inicio"><span className="brand-mark"><img src="/logo_mauro.jpg" alt="Logótipo MR" /></span><span className="brand-copy"><strong>MR</strong><span>Agência de Viagem & Turismo</span></span></a><p>Viagens pensadas com cuidado.<br />Experiências vividas com confiança.</p></div>
          <div className="footer-column"><span className="footer-label">Navegação</span>{navItems.slice(0, 4).map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}</div>
          <div className="footer-column"><span className="footer-label">Fale connosco</span><a href={WHATSAPP_URL} target="_blank" rel="noreferrer">WhatsApp</a><a href="mailto:mragenciadeviageturismo@gmail.com">Email</a><a href="#agendamento">Solicitar agendamento</a></div>
          <div className="footer-social"><span className="footer-label">Presença digital</span><div className="social-placeholder"><MessageCircle size={18} /><span>WhatsApp activo</span></div><small>Redes sociais em actualização</small></div>
        </div>
        <div className="container footer-bottom"><span>© {new Date().getFullYear()} MR - Agência de Viagem & Turismo</span><span>Luanda, Angola</span><a href="#inicio">Voltar ao topo <ArrowDown size={15} /></a></div>
      </footer>

      <a className="floating-whatsapp" href={WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label={`Falar pelo WhatsApp. ${WHATSAPP_LABEL}`}><MessageCircle size={25} /></a>
    </div>
  );
}

function ArrowUpRightIcon() {
  return <ArrowRight size={16} />;
}

export default App;
