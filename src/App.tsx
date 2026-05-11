import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Explore from './pages/Explore';
import ListItem from './pages/ListItem';
import ItemDetail from './pages/ItemDetail';
import Profile from './pages/Profile';
import { Toaster } from './components/ui/sonner';

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/listings/:id" element={<ItemDetail />} />
            <Route path="/list-item" element={<ListItem />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/messages" element={<div className="container py-20 text-center"><h1>Messages Coming Soon</h1></div>} />
          </Routes>
        </Layout>
        <Toaster position="top-center" />
      </AuthProvider>
    </Router>
  );
}
