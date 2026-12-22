import { createRoot } from 'react-dom/client';
import { Hero } from './components/Hero';
import { WorksGallery } from './components/WorksGallery';
import { ContactPage } from './components/ContactPage';
import './fonts.css';
import './styles.css';

const isGallery = /^\/works\/?$/.test(location.pathname);
const isContact = /^\/contact\/?$/.test(location.pathname);
if (isContact) document.title = 'ご相談・お見積り | proworks';
createRoot(document.getElementById('root')!).render(isGallery ? <WorksGallery /> : isContact ? <ContactPage /> : <Hero />);
