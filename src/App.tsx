import { Link, Route, Routes, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import BackToTop from './components/BackToTop';
import Seo from './components/Seo';
import Home from './pages/Home';
import ProductsPage from './pages/ProductsPage';
import ProductDetail from './pages/ProductDetail';
import WorksPage from './pages/WorksPage';
import TaxPage from './pages/TaxPage';
import ContactPage from './pages/ContactPage';
import CareersPage from './pages/CareersPage';
import PrivacyPolicy, { CookiePolicy, Legal } from './pages/LegalPages';
import NotFound from './pages/NotFound';

function ScrollTop(){const {pathname}=useLocation(); useEffect(()=>scrollTo({top:0}),[pathname]); return null;}
export default function App(){return <><Seo/><ScrollTop/><Navbar/><main><Routes><Route path="/" element={<Home/>}/><Route path="/prodotti-servizi" element={<ProductsPage/>}/><Route path="/prodotti-servizi/:slug" element={<ProductDetail/>}/><Route path="/i-nostri-lavori" element={<WorksPage/>}/><Route path="/detrazioni-fiscali" element={<TaxPage/>}/><Route path="/contatti" element={<ContactPage/>}/><Route path="/lavora-con-noi" element={<CareersPage/>}/><Route path="/privacy-policy" element={<PrivacyPolicy/>}/><Route path="/cookie-policy" element={<CookiePolicy/>}/><Route path="/note-legali" element={<Legal/>}/><Route path="*" element={<NotFound/>}/></Routes></main><div className="fixed inset-x-0 bottom-0 z-30 border-t border-black/10 bg-white p-3 shadow-soft md:hidden"><Link className="btn btn-dark w-full" to="/contatti">Richiedi Preventivo</Link></div><WhatsAppButton/><BackToTop/><Footer/></>}
