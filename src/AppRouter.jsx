import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './layout';
import App from './App';
import Category from './Categories';

export default function AppRouter() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/category" element={<Category />} />
        </Routes>
      </Layout>
    </Router>
  );
}
