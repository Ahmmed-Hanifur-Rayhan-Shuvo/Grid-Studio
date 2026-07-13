import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useFirestore } from '../context/FirestoreContext';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const { currentUser, logoutUser, getCartCount } = useFirestore();
  const navigate = useNavigate();
  const location = useLocation();

  // Check admin status on mount and when location changes
  useEffect(() => {
    const adminStatus = localStorage.getItem('isAdmin') === 'true';
    setIsAdmin(adminStatus);
  }, [location]);

  const handleLogout = async () => {
    await logoutUser();
    navigate('/');
  };

  // Close menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  // Text color classes
  const textPrimary = 'text-[#0a0a0f] dark:text-white';
  const textSecondary = 'text-gray-600 dark:text-gray-300';
  const textMuted = 'text-gray-500 dark:text-gray-400';

  return (
    <header className="bg-white/80 dark:bg-[#0a0a0f]/95 backdrop-blur-md py-4 border-b border-gray-200 dark:border-[#1a1a2e] fixed top-0 left-0 right-0 z-50 transition-colors duration-300">
      <div className="container mx-auto px-4 md:px-8">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-1 text-2xl md:text-3xl no-underline">
            <span className="font-display font-extrabold text-[#0a0a0f] dark:text-white tracking-[2px]">GRID</span>
            <span className="font-display text-[#00d4ff] text-3xl md:text-4xl skew-x-[-10deg] inline-block">//</span>
            <span className="font-display font-extrabold text-[#0a0a0f] dark:text-white tracking-[2px]">STUDIO</span>
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-8 list-none">
            <li>
              <NavLink 
                to="/" 
                className={({ isActive }) => 
                  `${isActive ? 'text-[#00d4ff] dark:text-[#00d4ff] border-b-2 border-[#00d4ff]' : 'text-gray-600 dark:text-gray-300 hover:text-[#0a0a0f] dark:hover:text-white'} transition-colors text-sm tracking-[1px]`
                }
              >
                HOME
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/products" 
                className={({ isActive }) => 
                  `${isActive ? 'text-[#00d4ff] dark:text-[#00d4ff] border-b-2 border-[#00d4ff]' : 'text-gray-600 dark:text-gray-300 hover:text-[#0a0a0f] dark:hover:text-white'} transition-colors text-sm tracking-[1px]`
                }
              >
                PRODUCTS
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/studio" 
                className={({ isActive }) => 
                  `${isActive ? 'text-[#00d4ff] dark:text-[#00d4ff] border-b-2 border-[#00d4ff]' : 'text-gray-600 dark:text-gray-300 hover:text-[#0a0a0f] dark:hover:text-white'} transition-colors text-sm tracking-[1px]`
                }
              >
                STUDIO
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/contact" 
                className={({ isActive }) => 
                  `${isActive ? 'text-[#00d4ff] dark:text-[#00d4ff] border-b-2 border-[#00d4ff]' : 'text-gray-600 dark:text-gray-300 hover:text-[#0a0a0f] dark:hover:text-white'} transition-colors text-sm tracking-[1px]`
                }
              >
                CONTACT
              </NavLink>
            </li>
            
            {/* User Dashboard - show when logged in */}
            {currentUser && (
              <li>
                <NavLink 
                  to="/dashboard" 
                  className={({ isActive }) => 
                    `${isActive ? 'text-[#00d4ff] dark:text-[#00d4ff] border-b-2 border-[#00d4ff]' : 'text-gray-600 dark:text-gray-300 hover:text-[#0a0a0f] dark:hover:text-white'} transition-colors text-sm tracking-[1px]`
                  }
                >
                  DASHBOARD
                </NavLink>
              </li>
            )}
            
            <li>
              {currentUser ? (
                <button 
                  onClick={handleLogout} 
                  className="text-gray-600 dark:text-gray-300 hover:text-[#0a0a0f] dark:hover:text-white transition-colors text-sm tracking-[1px]"
                >
                  LOGOUT
                </button>
              ) : (
                <NavLink 
                  to="/account" 
                  className={({ isActive }) => 
                    `${isActive ? 'text-[#00d4ff] dark:text-[#00d4ff] border-b-2 border-[#00d4ff]' : 'text-gray-600 dark:text-gray-300 hover:text-[#0a0a0f] dark:hover:text-white'} transition-colors text-sm tracking-[1px]`
                  }
                >
                  ACCOUNT
                </NavLink>
              )}
            </li>
            
            {/* Admin Link - only show when admin is logged in */}
            {isAdmin && (
              <li>
                <NavLink 
                  to="/admin/dashboard" 
                  className={({ isActive }) => 
                    `${isActive ? 'text-[#ff3366] border-b-2 border-[#ff3366]' : 'text-[#ff3366] hover:text-[#ff3366]/80'} transition-colors text-sm tracking-[1px] font-bold`
                  }
                >
                  ADMIN
                </NavLink>
              </li>
            )}
          </ul>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <button 
              onClick={() => setIsSearchOpen(!isSearchOpen)} 
              className="text-[#0a0a0f] dark:text-white text-lg hover:text-[#00d4ff] transition-all"
            >
              <i className="fas fa-search"></i>
            </button>
            <Link to="/cart" className="relative text-[#0a0a0f] dark:text-white text-lg hover:text-[#00d4ff] transition-all">
              <i className="fas fa-shopping-cart"></i>
              <span className="absolute -top-2 -right-3 bg-[#00d4ff] text-white dark:text-[#0a0a0f] text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                {getCartCount()}
              </span>
            </Link>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)} 
              className="md:hidden flex flex-col gap-1.5 w-[28px]"
            >
              <span className={`w-full h-0.5 bg-[#0a0a0f] dark:bg-white transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-[5px]' : ''}`}></span>
              <span className={`w-full h-0.5 bg-[#0a0a0f] dark:bg-white transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
              <span className={`w-full h-0.5 bg-[#0a0a0f] dark:bg-white transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-[5px]' : ''}`}></span>
            </button>
          </div>
        </nav>

        {/* Search Bar */}
        <div className={`transition-all duration-300 overflow-hidden ${isSearchOpen ? 'max-h-[100px] pt-4' : 'max-h-0'}`}>
          <div className="relative">
            <input 
              type="text" 
              placeholder="SEARCH PRODUCTS..." 
              className="w-full bg-gray-50 dark:bg-[#1a1a2e] border-2 border-gray-200 dark:border-[#2a2a4e] p-3 text-[#0a0a0f] dark:text-white rounded-xl outline-none focus:border-[#00d4ff] transition-colors"
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 text-[#00d4ff]">
              <i className="fas fa-arrow-right"></i>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden transition-all duration-300 overflow-hidden ${isMenuOpen ? 'max-h-[600px] pt-4' : 'max-h-0'}`}>
          <ul className="flex flex-col items-center gap-4 list-none border-t border-gray-200 dark:border-[#1a1a2e] pt-4">
            <li><Link to="/" className="text-gray-600 dark:text-gray-300 hover:text-[#0a0a0f] dark:hover:text-white text-sm tracking-[1px]" onClick={() => setIsMenuOpen(false)}>HOME</Link></li>
            <li><Link to="/products" className="text-gray-600 dark:text-gray-300 hover:text-[#0a0a0f] dark:hover:text-white text-sm tracking-[1px]" onClick={() => setIsMenuOpen(false)}>PRODUCTS</Link></li>
            <li><Link to="/studio" className="text-gray-600 dark:text-gray-300 hover:text-[#0a0a0f] dark:hover:text-white text-sm tracking-[1px]" onClick={() => setIsMenuOpen(false)}>STUDIO</Link></li>
            <li><Link to="/contact" className="text-gray-600 dark:text-gray-300 hover:text-[#0a0a0f] dark:hover:text-white text-sm tracking-[1px]" onClick={() => setIsMenuOpen(false)}>CONTACT</Link></li>
            
            {currentUser && (
              <li><Link to="/dashboard" className="text-gray-600 dark:text-gray-300 hover:text-[#0a0a0f] dark:hover:text-white text-sm tracking-[1px]" onClick={() => setIsMenuOpen(false)}>DASHBOARD</Link></li>
            )}
            
            <li>
              {currentUser ? (
                <button onClick={() => { handleLogout(); setIsMenuOpen(false); }} className="text-gray-600 dark:text-gray-300 hover:text-[#0a0a0f] dark:hover:text-white text-sm tracking-[1px]">LOGOUT</button>
              ) : (
                <Link to="/account" className="text-gray-600 dark:text-gray-300 hover:text-[#0a0a0f] dark:hover:text-white text-sm tracking-[1px]" onClick={() => setIsMenuOpen(false)}>ACCOUNT</Link>
              )}
            </li>
            
            {isAdmin && (
              <li><Link to="/admin/dashboard" className="text-[#ff3366] hover:text-[#ff3366]/80 text-sm tracking-[1px] font-bold" onClick={() => setIsMenuOpen(false)}>ADMIN</Link></li>
            )}
          </ul>
        </div>
      </div>
    </header>
  );
};

export default Navbar;