import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  initialProducts,
  initialCategories,
  initialUnitTypes,
  initialBrands,
  initialStatuses,
  initialUsers,
  initialAdmins,
  initialInstitutionalInfo
} from '../data/mockData';

const StoreContext = createContext();

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore debe ser usado dentro de un StoreProvider');
  }
  return context;
};

const hashPassword = (password) => {
  if (!password) return '';
  const mask = "••••••••";
  const mockHash = btoa(password).substring(0, 12);
  return `sha256_${mask}_${mockHash}`;
};

// Helpers de conversión HSL para extracción cromática viva
const rgbToHsl = (r, g, b) => {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h, s, l = (max + min) / 2;

  if (max === min) {
    h = s = 0;
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }
  return [h * 360, s * 100, l * 100];
};

const hslToHex = (h, s, l) => {
  l /= 100;
  const a = s * Math.min(l, 1 - l) / 100;
  const f = n => {
    const k = (n + h / 30) % 12;
    const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color).toString(16).padStart(2, '0');
  };
  return `#${f(0)}${f(8)}${f(4)}`;
};

export const StoreProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const showToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('mv_users');
    return saved ? JSON.parse(saved) : initialUsers;
  });

  useEffect(() => {
    localStorage.setItem('mv_users', JSON.stringify(users));
  }, [users]);

  const [loggedInUser, setLoggedInUser] = useState(() => {
    const saved = localStorage.getItem('mv_logged_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [currentRole, setCurrentRole] = useState(() => {
    const saved = localStorage.getItem('mv_role');
    return saved ? saved : 'client';
  });

  useEffect(() => {
    if (loggedInUser) {
      localStorage.setItem('mv_logged_user', JSON.stringify(loggedInUser));
      localStorage.setItem('mv_role', currentRole);
    } else {
      localStorage.removeItem('mv_logged_user');
      localStorage.setItem('mv_role', 'client');
    }
  }, [loggedInUser, currentRole]);

  const [headerAddress, setHeaderAddress] = useState(() => {
    const saved = localStorage.getItem('mv_header_address');
    return saved !== null ? saved : 'Av. Camino Real 450, San Isidro, Lima';
  });

  useEffect(() => {
    localStorage.setItem('mv_header_address', headerAddress);
  }, [headerAddress]);

  const [aboutTitle, setAboutTitle] = useState(() => {
    return localStorage.getItem('mv_about_title') || initialInstitutionalInfo.aboutTitle || 'Quiénes Somos';
  });

  const [aboutPhoto, setAboutPhoto] = useState(() => {
    return localStorage.getItem('mv_about_photo') || initialInstitutionalInfo.aboutPhoto || '';
  });

  const [aboutHistory, setAboutHistory] = useState(() => {
    return localStorage.getItem('mv_about_history') || initialInstitutionalInfo.history || '';
  });

  useEffect(() => {
    localStorage.setItem('mv_about_title', aboutTitle);
  }, [aboutTitle]);

  useEffect(() => {
    localStorage.setItem('mv_about_photo', aboutPhoto);
  }, [aboutPhoto]);

  useEffect(() => {
    localStorage.setItem('mv_about_history', aboutHistory);
  }, [aboutHistory]);

  const deliverySession = {
    method: 'pickup',
    address: headerAddress || 'Recojo en tienda',
    district: 'N/A',
    fee: 0.00
  };

  const [logoUrl, setLogoUrl] = useState(() => {
    return localStorage.getItem('mv_logo_url') || '';
  });

  useEffect(() => {
    localStorage.setItem('mv_logo_url', logoUrl);
  }, [logoUrl]);

  const [themeColors, setThemeColors] = useState(() => {
    const saved = localStorage.getItem('mv_theme_colors');
    return saved ? JSON.parse(saved) : {
      bg: '#F9F8F6',
      text: '#2C2A29',
      accent: '#587A5B',
      card: '#FFFFFF',
      headerBg: '#FFFFFF'
    };
  });

  useEffect(() => {
    localStorage.setItem('mv_theme_colors', JSON.stringify(themeColors));
    
    document.documentElement.style.setProperty('--bg-color', themeColors.bg);
    document.documentElement.style.setProperty('--text-color', themeColors.text);
    document.documentElement.style.setProperty('--accent-color', themeColors.accent);
    document.documentElement.style.setProperty('--card-bg', themeColors.card);
    document.documentElement.style.setProperty('--header-bg', themeColors.headerBg);
    
    const lightColor = themeColors.accent.startsWith('#') && themeColors.accent.length === 7
      ? themeColors.accent + '15'
      : 'rgba(88, 122, 91, 0.08)';
    
    document.documentElement.style.setProperty('--accent-light', lightColor);
    document.documentElement.style.setProperty('--accent-hover', themeColors.accent);
  }, [themeColors]);

  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('mv_products');
    return saved ? JSON.parse(saved) : initialProducts;
  });

  const [categories, setCategories] = useState(() => {
    const saved = localStorage.getItem('mv_categories');
    return saved ? JSON.parse(saved) : initialCategories;
  });

  const [institutionalInfo, setInstitutionalInfo] = useState(() => {
    const saved = localStorage.getItem('mv_info');
    return saved ? JSON.parse(saved) : initialInstitutionalInfo;
  });

  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('mv_orders');
    return saved ? JSON.parse(saved) : [];
  });

  // Marcas y Unidades dinámicas en Estado
  const [brands, setBrands] = useState(() => {
    const saved = localStorage.getItem('mv_brands');
    return saved ? JSON.parse(saved) : initialBrands;
  });

  const [unitTypes, setUnitTypes] = useState(() => {
    const saved = localStorage.getItem('mv_unit_types');
    return saved ? JSON.parse(saved) : initialUnitTypes;
  });

  useEffect(() => {
    localStorage.setItem('mv_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('mv_categories', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem('mv_info', JSON.stringify(institutionalInfo));
  }, [institutionalInfo]);

  useEffect(() => {
    localStorage.setItem('mv_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('mv_brands', JSON.stringify(brands));
  }, [brands]);

  useEffect(() => {
    localStorage.setItem('mv_unit_types', JSON.stringify(unitTypes));
  }, [unitTypes]);

  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('mv_cart');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('mv_cart', JSON.stringify(cart));
  }, [cart]);

  const [searchQuery, setSearchQuery] = useState('');

  const statuses = initialStatuses;

  const login = (emailOrUsername, password) => {
    if (emailOrUsername === 'admin_vera' && password === 'admin') {
      const adminSession = {
        id: 0,
        username: 'admin_vera',
        first_name: 'Admin',
        last_name: 'Vera',
        email: 'admin@mercadoverde.com',
        role: 'admin'
      };
      setLoggedInUser(adminSession);
      setCurrentRole('admin');
      showToast('Sesión de Administrador iniciada', 'success');
      return { success: true, role: 'admin', user: adminSession };
    }

    const foundUser = users.find(u => u.email.toLowerCase() === emailOrUsername.toLowerCase());
    if (foundUser) {
      const clientSession = {
        ...foundUser,
        role: 'client'
      };
      setLoggedInUser(clientSession);
      setCurrentRole('client');
      showToast(`Bienvenido ${foundUser.first_name}`, 'success');
      return { success: true, role: 'client', user: clientSession };
    }

    return { success: false, error: 'Correo o contraseña incorrectos.' };
  };

  const loginWithGoogle = (email, name) => {
    const names = name.split(' ');
    const firstName = names[0] || 'Usuario';
    const lastName = names.slice(1).join(' ') || 'Google';

    let foundUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    
    if (!foundUser) {
      foundUser = {
        id: Date.now(),
        first_name: firstName,
        last_name: lastName,
        email: email,
        password_hash: 'sha256_google_oauth_protected'
      };
      setUsers(prev => [...prev, foundUser]);
    }

    const mockJwt = `jwt_eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.${btoa(JSON.stringify({
      id: foundUser.id,
      email: foundUser.email,
      name: foundUser.first_name,
      role: 'client',
      exp: Math.floor(Date.now() / 1000) + 7200
    }))}.signature_verification`;

    localStorage.setItem('mv_oauth_jwt_token', mockJwt);

    const clientSession = {
      ...foundUser,
      role: 'client',
      jwtToken: mockJwt
    };
    setLoggedInUser(clientSession);
    setCurrentRole('client');
    showToast(`Sesión iniciada con Google como ${firstName}`, 'success');
    return { success: true, user: clientSession };
  };

  const registerUser = (userData) => {
    const emailExists = users.some(u => u.email.toLowerCase() === userData.email.toLowerCase());
    if (emailExists) {
      return { success: false, error: 'El correo electrónico ya está registrado.' };
    }

    const encryptedPassword = hashPassword(userData.password);

    const newUser = {
      id: Date.now(),
      first_name: userData.first_name,
      last_name: userData.last_name,
      email: userData.email,
      password_hash: encryptedPassword
    };

    setUsers(prev => [...prev, newUser]);
    
    const clientSession = {
      ...newUser,
      role: 'client'
    };
    setLoggedInUser(clientSession);
    setCurrentRole('client');
    showToast('Cuenta creada y sesión iniciada', 'success');

    return { success: true, user: clientSession };
  };

  const logout = () => {
    setLoggedInUser(null);
    setCurrentRole('client');
    localStorage.removeItem('mv_oauth_jwt_token');
    clearCart();
    showToast('Sesión cerrada correctamente', 'info');
    return true;
  };

  const updateThemeColors = (colors) => {
    setThemeColors(colors);
  };

  const resetThemeColors = () => {
    setThemeColors({
      bg: '#F9F8F6',
      text: '#2C2A29',
      accent: '#587A5B',
      card: '#FFFFFF',
      headerBg: '#FFFFFF'
    });
  };

  // Análisis HSL de alta saturación y contraste vivo
  const extractColorsFromLogo = () => {
    if (!logoUrl) {
      showToast('Por favor configura un logotipo primero.', 'error');
      return;
    }

    const img = new Image();
    img.crossOrigin = 'Anonymous';
    img.src = logoUrl;

    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = 10;
        canvas.height = 10;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, 10, 10);
        const imgData = ctx.getImageData(0, 0, 10, 10).data;

        let r = 0, g = 0, b = 0, count = 0;
        for (let i = 0; i < imgData.length; i += 4) {
          const alpha = imgData[i + 3];
          if (alpha > 50) {
            r += imgData[i];
            g += imgData[i + 1];
            b += imgData[i + 2];
            count++;
          }
        }

        if (count === 0) {
          r = 88; g = 122; b = 91;
        } else {
          r = Math.round(r / count);
          g = Math.round(g / count);
          b = Math.round(b / count);
        }

        const hsl = rgbToHsl(r, g, b);
        const h = hsl[0];
        // Forzar saturación alta para un tema vivo y llamativo
        const s = Math.max(hsl[1], 80); 
        const lAccent = 44; 
        const lBg = 96; 
        const lHeaderBg = 91; 
        const lText = 15; 

        const extractedTheme = {
          bg: hslToHex(h, 45, lBg),
          text: hslToHex(h, 50, lText),
          accent: hslToHex(h, s, lAccent),
          card: '#FFFFFF',
          headerBg: hslToHex(h, 30, lHeaderBg)
        };

        setThemeColors(extractedTheme);
        showToast('Paleta de colores viva sincronizada desde tu logotipo.', 'success');
      } catch (err) {
        console.error('Error al analizar píxeles del canvas:', err);
        fallbackSyncColors();
      }
    };

    img.onerror = () => {
      fallbackSyncColors();
    };
  };

  const fallbackSyncColors = () => {
    const urlLower = logoUrl.toLowerCase();
    if (urlLower.includes('gold') || urlLower.includes('oro') || urlLower.includes('amarillo') || urlLower.includes('honey')) {
      setThemeColors({
        bg: '#FAF8EE',
        text: '#3A2E12',
        accent: '#D97706',
        card: '#FFFFFF',
        headerBg: '#FEF3C7'
      });
    } else if (urlLower.includes('dark') || urlLower.includes('black') || urlLower.includes('carbon')) {
      setThemeColors({
        bg: '#F3F4F6',
        text: '#111827',
        accent: '#1F2937',
        card: '#FFFFFF',
        headerBg: '#E5E7EB'
      });
    } else {
      setThemeColors({
        bg: '#ECFDF5',
        text: '#064E3B',
        accent: '#059669',
        card: '#FFFFFF',
        headerBg: '#D1FAE5'
      });
    }
    showToast('Sincronizados colores llamativos con paletas de respaldo debido a restricciones CORS.', 'info');
  };

  const [paletteIndex, setPaletteIndex] = useState(0);
  const PALETTES = [
    {
      bg: '#FAF8F6',
      text: '#3C2F2F',
      accent: '#9E6F56',
      card: '#FFFFFF',
      headerBg: '#F3ECE7'
    },
    {
      bg: '#F2F2F2',
      text: '#1C1C1C',
      accent: '#4A4A4A',
      card: '#FFFFFF',
      headerBg: '#E5E5E5'
    },
    {
      bg: '#F4F7F5',
      text: '#223225',
      accent: '#2A5C37',
      card: '#FFFFFF',
      headerBg: '#E9EFEA'
    },
    {
      bg: '#FAF9F5',
      text: '#2D2922',
      accent: '#A38450',
      card: '#FFFFFF',
      headerBg: '#F5EFE3'
    }
  ];

  const generateHarmonicPalette = () => {
    const nextIndex = (paletteIndex + 1) % PALETTES.length;
    setPaletteIndex(nextIndex);
    setThemeColors(PALETTES[nextIndex]);
    showToast('Se ha generado una paleta cromática equilibrada.', 'success');
  };

  const addToCart = (product, quantity = 1) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.product.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevCart, { id: Date.now() + Math.random(), product, quantity }];
    });
    showToast(`Agregado al carrito: ${product.name} ${quantity} unidades`, 'success');
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
    showToast('Producto removido del carrito', 'info');
  };

  const updateCartQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const checkoutCart = (shippingDetails) => {
    if (cart.length === 0) return null;

    const subtotal = cart.reduce((acc, item) => acc + item.product.unit_price * item.quantity, 0);
    const total = subtotal;

    const newOrder = {
      id: `MV-${Math.floor(100000 + Math.random() * 900000)}`,
      user_id: loggedInUser ? loggedInUser.id : 999,
      created_at: new Date().toISOString(),
      status_id: 1,
      total: total,
      subtotal: subtotal,
      shipping_cost: 0.00,
      shipping_details: {
        ...shippingDetails,
        address: headerAddress || 'Recojo en tienda',
        shipping_method: 'Recojo en tienda'
      },
      branch: headerAddress || 'Recojo en tienda',
      items: cart.map(item => ({
        id: Math.floor(Math.random() * 10000),
        product: item.product,
        quantity: item.quantity,
        unit_price: item.product.unit_price
      }))
    };

    setOrders(prevOrders => [newOrder, ...prevOrders]);
    clearCart();
    showToast('Pedido registrado con éxito', 'success');
    return newOrder;
  };

  const updateOrderStatus = (orderId, statusId) => {
    setOrders(prevOrders =>
      prevOrders.map(order =>
        order.id === orderId ? { ...order, status_id: statusId } : order
      )
    );
    showToast(`Estado de pedido actualizado a: ${statuses.find(s => s.id === statusId)?.name}`, 'info');
  };

  // Agregar producto con soporte de marca/unidad libre
  const addProduct = (productData) => {
    let brandId = parseInt(productData.brand_id);
    if (productData.brand_name) {
      const nameClean = productData.brand_name.trim();
      const existingBrand = brands.find(b => b.name.toLowerCase() === nameClean.toLowerCase());
      if (existingBrand) {
        brandId = existingBrand.id;
      } else {
        brandId = brands.length > 0 ? Math.max(...brands.map(b => b.id)) + 1 : 1;
        const newBrand = { id: brandId, name: nameClean };
        setBrands(prev => [...prev, newBrand]);
      }
    }

    let unitTypeId = parseInt(productData.unit_type_id);
    if (productData.unit_symbol) {
      const symbolClean = productData.unit_symbol.trim();
      const existingUnit = unitTypes.find(u => u.symbol.toLowerCase() === symbolClean.toLowerCase());
      if (existingUnit) {
        unitTypeId = existingUnit.id;
      } else {
        unitTypeId = unitTypes.length > 0 ? Math.max(...unitTypes.map(u => u.id)) + 1 : 1;
        const newUnit = { id: unitTypeId, symbol: symbolClean };
        setUnitTypes(prev => [...prev, newUnit]);
      }
    }

    const newProduct = {
      id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1,
      name: productData.name,
      unit_price: parseFloat(productData.unit_price),
      description: productData.description,
      image_url: productData.image_url,
      category_id: parseInt(productData.category_id),
      brand_id: brandId,
      unit_type_id: unitTypeId
    };

    setProducts(prevProducts => [...prevProducts, newProduct]);
    showToast('Producto agregado al catálogo', 'success');
    return newProduct;
  };

  // Actualizar producto con soporte de marca/unidad libre
  const updateProduct = (updatedProduct) => {
    let brandId = parseInt(updatedProduct.brand_id);
    if (updatedProduct.brand_name) {
      const nameClean = updatedProduct.brand_name.trim();
      const existingBrand = brands.find(b => b.name.toLowerCase() === nameClean.toLowerCase());
      if (existingBrand) {
        brandId = existingBrand.id;
      } else {
        brandId = brands.length > 0 ? Math.max(...brands.map(b => b.id)) + 1 : 1;
        const newBrand = { id: brandId, name: nameClean };
        setBrands(prev => [...prev, newBrand]);
      }
    }

    let unitTypeId = parseInt(updatedProduct.unit_type_id);
    if (updatedProduct.unit_symbol) {
      const symbolClean = updatedProduct.unit_symbol.trim();
      const existingUnit = unitTypes.find(u => u.symbol.toLowerCase() === symbolClean.toLowerCase());
      if (existingUnit) {
        unitTypeId = existingUnit.id;
      } else {
        unitTypeId = unitTypes.length > 0 ? Math.max(...unitTypes.map(u => u.id)) + 1 : 1;
        const newUnit = { id: unitTypeId, symbol: symbolClean };
        setUnitTypes(prev => [...prev, newUnit]);
      }
    }

    const productData = {
      id: updatedProduct.id,
      name: updatedProduct.name,
      unit_price: parseFloat(updatedProduct.unit_price),
      description: updatedProduct.description,
      image_url: updatedProduct.image_url,
      category_id: parseInt(updatedProduct.category_id),
      brand_id: brandId,
      unit_type_id: unitTypeId
    };

    setProducts(prevProducts =>
      prevProducts.map(p => p.id === productData.id ? productData : p)
    );
    showToast('Producto actualizado en el catálogo', 'success');
  };

  const deleteProduct = (productId) => {
    setProducts(prevProducts => prevProducts.filter(p => p.id !== productId));
    removeFromCart(productId);
    showToast('Producto eliminado del catálogo', 'info');
  };

  const addCategory = (categoryName, parentId = null) => {
    const newCategory = {
      id: categories.length > 0 ? Math.max(...categories.map(c => c.id)) + 1 : 1,
      name: categoryName,
      parent_category_id: parentId ? parseInt(parentId) : null
    };
    setCategories(prevCategories => [...prevCategories, newCategory]);
    showToast('Categoría agregada con éxito', 'success');
    return newCategory;
  };

  const deleteCategory = (categoryId) => {
    setCategories(prevCategories => prevCategories.filter(c => c.id !== categoryId));
    setProducts(prevProducts =>
      prevProducts.map(p => p.category_id === categoryId ? { ...p, category_id: null } : p)
    );
    showToast('Categoría eliminada con éxito', 'info');
  };

  const updateInstitutionalInfo = (updatedInfo) => {
    setInstitutionalInfo(updatedInfo);
    showToast('Información de la empresa guardada con éxito', 'success');
  };

  const getProductCategory = (product) => {
    return categories.find(c => c.id === product.category_id);
  };

  const getProductBrand = (product) => {
    return brands.find(b => b.id === product.brand_id);
  };

  const getProductUnitSymbol = (product) => {
    const unit = unitTypes.find(u => u.id === product.unit_type_id);
    return unit ? unit.symbol : 'und';
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        categories,
        unitTypes,
        brands,
        statuses,
        orders,
        cart,
        users,
        headerAddress,
        aboutTitle,
        aboutPhoto,
        aboutHistory,
        loggedInUser,
        currentRole,
        searchQuery,
        institutionalInfo,
        themeColors,
        logoUrl,
        toasts,
        deliverySession,
        setHeaderAddress,
        setAboutTitle,
        setAboutPhoto,
        setAboutHistory,
        setSearchQuery,
        updateThemeColors,
        resetThemeColors,
        setLogoUrl,
        extractColorsFromLogo,
        generateHarmonicPalette,
        login,
        loginWithGoogle,
        registerUser,
        logout,
        showToast,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        checkoutCart,
        updateOrderStatus,
        addProduct,
        updateProduct,
        deleteProduct,
        addCategory,
        deleteCategory,
        updateInstitutionalInfo,
        getProductCategory,
        getProductBrand,
        getProductUnitSymbol,
        setBrands,
        setUnitTypes
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};
export default StoreContext;
