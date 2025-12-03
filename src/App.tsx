/*
  Replace the placeholder TSX App with a re-export of the real App implemented in App.jsx.
  This ensures the bundler uses the router-based UI (Navbar, Pages, Footer) instead of the
  simple placeholder that caused the white/light screen.
*/
import AppFromJsx from './App.jsx';
export default AppFromJsx;
