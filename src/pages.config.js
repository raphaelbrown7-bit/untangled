/**
 * pages.config.js - Page routing configuration
 * 
 * This file is AUTO-GENERATED. Do not add imports or modify PAGES manually.
 * Pages are auto-registered when you create files in the ./pages/ folder.
 * 
 * THE ONLY EDITABLE VALUE: mainPage
 * This controls which page is the landing page (shown when users visit the app).
 * 
 * Example file structure:
 * 
 *   import HomePage from './pages/HomePage';
 *   import Dashboard from './pages/Dashboard';
 *   import Settings from './pages/Settings';
 *   
 *   export const PAGES = {
 *       "HomePage": HomePage,
 *       "Dashboard": Dashboard,
 *       "Settings": Settings,
 *   }
 *   
 *   export const pagesConfig = {
 *       mainPage: "HomePage",
 *       Pages: PAGES,
 *   };
 * 
 * Example with Layout (wraps all pages):
 *
 *   import Home from './pages/Home';
 *   import Settings from './pages/Settings';
 *   import __Layout from './Layout.jsx';
 *
 *   export const PAGES = {
 *       "Home": Home,
 *       "Settings": Settings,
 *   }
 *
 *   export const pagesConfig = {
 *       mainPage: "Home",
 *       Pages: PAGES,
 *       Layout: __Layout,
 *   };
 *
 * To change the main page from HomePage to Dashboard, use find_replace:
 *   Old: mainPage: "HomePage",
 *   New: mainPage: "Dashboard",
 *
 * The mainPage value must match a key in the PAGES object exactly.
 */
import AdvancedSettings from './pages/AdvancedSettings';
import Assistant from './pages/Assistant';
import ChoosePlan from './pages/ChoosePlan';
import CryptoFundamentals from './pages/CryptoFundamentals';
import FreeAwareness from './pages/FreeAwareness';
import Home from './pages/Home';
import ProDashboard from './pages/ProDashboard';
import ProPillar1 from './pages/ProPillar1';
import ProPillar2 from './pages/ProPillar2';
import ProPillar3 from './pages/ProPillar3';
import ProPillar4 from './pages/ProPillar4';
import ProPillar5 from './pages/ProPillar5';
import RealEstateFundamentals from './pages/RealEstateFundamentals';
import Resources from './pages/Resources';
import StartHere from './pages/StartHere';
import StocksFundamentals from './pages/StocksFundamentals';
import Tools from './pages/Tools';
import __Layout from './Layout.jsx';


export const PAGES = {
    "AdvancedSettings": AdvancedSettings,
    "Assistant": Assistant,
    "ChoosePlan": ChoosePlan,
    "CryptoFundamentals": CryptoFundamentals,
    "FreeAwareness": FreeAwareness,
    "Home": Home,
    "ProDashboard": ProDashboard,
    "ProPillar1": ProPillar1,
    "ProPillar2": ProPillar2,
    "ProPillar3": ProPillar3,
    "ProPillar4": ProPillar4,
    "ProPillar5": ProPillar5,
    "RealEstateFundamentals": RealEstateFundamentals,
    "Resources": Resources,
    "StartHere": StartHere,
    "StocksFundamentals": StocksFundamentals,
    "Tools": Tools,
}

export const pagesConfig = {
    mainPage: "Home",
    Pages: PAGES,
    Layout: __Layout,
};