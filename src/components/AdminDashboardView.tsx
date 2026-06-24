/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  Plus, Trash2, Settings, ClipboardList, Check, X, Layers, 
  Store, DollarSign, ShoppingBag, TrendingUp, Edit2, Save, 
  Eye, EyeOff, Sparkles, Phone, FileText, Info, HelpCircle,
  Image, Upload, Video
} from 'lucide-react';
import { Product, StoreSettings, OrderRecord } from '../types';

interface AdminDashboardViewProps {
  products: Product[];
  settings: StoreSettings;
  orders: OrderRecord[];
  categories: string[];
  onAddProduct: (product: Omit<Product, 'id' | 'createdAt'>) => void;
  onUpdateProduct: (product: Product) => void;
  onDeleteProduct: (id: string) => void;
  onUpdateSettings: (settings: StoreSettings) => void;
  onUpdateOrderStatus: (orderId: string, status: 'Pending' | 'Completed' | 'Cancelled') => void;
  onAddCategory: (category: string) => void;
}

export default function AdminDashboardView({
  products,
  settings,
  orders,
  categories,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  onUpdateSettings,
  onUpdateOrderStatus,
  onAddCategory,
}: AdminDashboardViewProps) {
  const [activeTab, setActiveTab] = React.useState<'products' | 'orders' | 'settings'>('products');

  // Add Product Form State
  const [name, setName] = React.useState('');
  const [price, setPrice] = React.useState('');
  const [category, setCategory] = React.useState('Power bank');
  const [desc, setDesc] = React.useState('');
  const [imageUrl, setImageUrl] = React.useState('');
  const [inStock, setInStock] = React.useState(true);
  const [stockQuantity, setStockQuantity] = React.useState('10');
  const [visible, setVisible] = React.useState(true);
  
  // Create Product Variants State List
  const [variants, setVariants] = React.useState<{
    name: string;
    sku: string;
    price: number;
    image: string;
    inStock: boolean;
  }[]>([]);
  
  // Single variant inputs for creation form
  const [varName, setVarName] = React.useState('');
  const [varSku, setVarSku] = React.useState('');
  const [varPrice, setVarPrice] = React.useState('');
  const [varImage, setVarImage] = React.useState('');
  const [varInStock, setVarInStock] = React.useState(true);

  // Custom category addition
  const [showNewCatInput, setShowNewCatInput] = React.useState(false);
  const [newCategoryName, setNewCategoryName] = React.useState('');

  // Edit Product State
  const [editingProductId, setEditingProductId] = React.useState<string | null>(null);
  const [editName, setEditName] = React.useState('');
  const [editPrice, setEditPrice] = React.useState('');
  const [editCategory, setEditCategory] = React.useState('');
  const [editDesc, setEditDesc] = React.useState('');
  const [editImageUrl, setEditImageUrl] = React.useState('');
  const [editStockQuantity, setEditStockQuantity] = React.useState('');

  // Edit Product Variants State List
  const [editVariants, setEditVariants] = React.useState<{
    id: string;
    name: string;
    sku: string;
    price: number;
    image: string;
    inStock: boolean;
  }[]>([]);

  // Single variant inputs for editing form
  const [editVarName, setEditVarName] = React.useState('');
  const [editVarSku, setEditVarSku] = React.useState('');
  const [editVarPrice, setEditVarPrice] = React.useState('');
  const [editVarImage, setEditVarImage] = React.useState('');
  const [editVarInStock, setEditVarInStock] = React.useState(true);

  // File Upload State & Refs for Create Product
  const [isDragging, setIsDragging] = React.useState(false);
  const fileInputRef = React.useRef<HTMLInputElement | null>(null);

  // File Upload State & Refs for Edit Product
  const [isEditDragging, setIsEditDragging] = React.useState(false);
  const editFileInputRef = React.useRef<HTMLInputElement | null>(null);

  // Memory Optimization: track local object URLs so they can be revoked on unmount
  const objectUrlsRef = React.useRef<string[]>([]);
  const createLocalImageUrl = (file: File) => {
    const url = URL.createObjectURL(file);
    objectUrlsRef.current.push(url);
    return url;
  };

  React.useEffect(() => {
    return () => {
      // Cleanup all generated object URLs on unmount
      objectUrlsRef.current.forEach((url) => {
        if (url.startsWith('blob:')) {
          URL.revokeObjectURL(url);
        }
      });
    };
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const localUrl = createLocalImageUrl(file);
      setImageUrl(localUrl);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const localUrl = createLocalImageUrl(file);
      setImageUrl(localUrl);
    }
  };

  const handleRemoveImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImageUrl('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleEditFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const localUrl = createLocalImageUrl(file);
      setEditImageUrl(localUrl);
    }
  };

  const handleEditDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsEditDragging(true);
  };

  const handleEditDragLeave = () => {
    setIsEditDragging(false);
  };

  const handleEditDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsEditDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const localUrl = createLocalImageUrl(file);
      setEditImageUrl(localUrl);
    }
  };

  const handleEditRemoveImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setEditImageUrl('');
    if (editFileInputRef.current) {
      editFileInputRef.current.value = '';
    }
  };

  // Store Customizer Settings State
  const [storeName, setStoreName] = React.useState(settings.storeName);
  const [storeDesc, setStoreDesc] = React.useState(settings.storeDescription);
  const [whatsappNumber, setWhatsappNumber] = React.useState(settings.whatsappNumber);
  const [bannerColor, setBannerColor] = React.useState(settings.bannerColor);
  const [avatarText, setAvatarText] = React.useState(settings.avatarText);
  const [avatarSubtext, setAvatarSubtext] = React.useState(settings.avatarSubtext);
  const [hideOutOfStockSetting, setHideOutOfStockSetting] = React.useState(settings.hideOutOfStock ?? false);
  const [bannerVideo, setBannerVideo] = React.useState(settings.bannerVideo || '');
  const [isBannerDragging, setIsBannerDragging] = React.useState(false);
  const bannerVideoInputRef = React.useRef<HTMLInputElement | null>(null);

  // Sync state if settings changed
  React.useEffect(() => {
    setStoreName(settings.storeName);
    setStoreDesc(settings.storeDescription);
    setWhatsappNumber(settings.whatsappNumber);
    setBannerColor(settings.bannerColor);
    setAvatarText(settings.avatarText);
    setAvatarSubtext(settings.avatarSubtext);
    setHideOutOfStockSetting(settings.hideOutOfStock ?? false);
    setBannerVideo(settings.bannerVideo || '');
  }, [settings]);

  const handleBannerVideoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setBannerVideo(url);
    }
  };

  const handleBannerVideoDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsBannerDragging(true);
  };

  const handleBannerVideoDragLeave = () => {
    setIsBannerDragging(false);
  };

  const handleBannerVideoDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsBannerDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('video/')) {
      const url = URL.createObjectURL(file);
      setBannerVideo(url);
    }
  };

  const handleClearBannerVideo = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setBannerVideo('');
    if (bannerVideoInputRef.current) {
      bannerVideoInputRef.current.value = '';
    }
  };

  // Handle Preset Image click for easier demo
  const handlePresetImage = (url: string) => {
    setImageUrl(url);
  };

  const handleAddVariantToForm = () => {
    if (!varName.trim() || !varPrice) return;
    setVariants((prev) => [
      ...prev,
      {
        name: varName.trim(),
        sku: varSku.trim() || 'SKU-' + Math.floor(Math.random() * 90000 + 10000),
        price: parseFloat(varPrice),
        image: varImage.trim(),
        inStock: varInStock,
      }
    ]);
    // reset single inputs
    setVarName('');
    setVarSku('');
    setVarPrice('');
    setVarImage('');
    setVarInStock(true);
  };

  const handleRemoveVariantFromForm = (idx: number) => {
    setVariants((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleAddVariantToEdit = () => {
    if (!editVarName.trim() || !editVarPrice) return;
    setEditVariants((prev) => [
      ...prev,
      {
        id: 'var-' + Date.now() + Math.floor(Math.random() * 100).toString(),
        name: editVarName.trim(),
        sku: editVarSku.trim() || 'SKU-' + Math.floor(Math.random() * 90000 + 10000),
        price: parseFloat(editVarPrice),
        image: editVarImage.trim(),
        inStock: editVarInStock,
      }
    ]);
    // reset inputs
    setEditVarName('');
    setEditVarSku('');
    setEditVarPrice('');
    setEditVarImage('');
    setEditVarInStock(true);
  };

  const handleRemoveVariantFromEdit = (id: string) => {
    setEditVariants((prev) => prev.filter((v) => v.id !== id));
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !price) return;

    onAddProduct({
      name: name.trim(),
      price: parseFloat(price),
      category,
      desc: desc.trim(),
      image: imageUrl.trim(),
      inStock: inStock && (stockQuantity ? parseInt(stockQuantity) > 0 : true),
      stockQuantity: stockQuantity ? parseInt(stockQuantity) : undefined,
      visible,
      variants: variants.map((v) => ({ ...v, id: 'var-' + Math.floor(Math.random() * 100000).toString() })),
    });

    // Reset Form
    setName('');
    setPrice('');
    setDesc('');
    setImageUrl('');
    setInStock(true);
    setStockQuantity('10');
    setVisible(true);
    setVariants([]);
  };

  const handleStartEdit = (p: Product) => {
    setEditingProductId(p.id);
    setEditName(p.name);
    setEditPrice(p.price.toString());
    setEditCategory(p.category);
    setEditDesc(p.desc);
    setEditImageUrl(p.image || '');
    setEditVariants(p.variants || []);
    setEditStockQuantity(p.stockQuantity !== undefined ? p.stockQuantity.toString() : '10');
  };

  const handleSaveEdit = (p: Product) => {
    if (!editName.trim() || !editPrice) return;
    const parsedStock = editStockQuantity ? parseInt(editStockQuantity) : undefined;
    onUpdateProduct({
      ...p,
      name: editName.trim(),
      price: parseFloat(editPrice),
      category: editCategory,
      desc: editDesc.trim(),
      image: editImageUrl.trim(),
      variants: editVariants,
      stockQuantity: parsedStock,
      inStock: parsedStock !== undefined ? parsedStock > 0 : p.inStock,
    });
    setEditingProductId(null);
    setEditVariants([]);
    setEditStockQuantity('');
  };

  const handleSaveSettingsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSettings({
      storeName: storeName.trim(),
      storeDescription: storeDesc.trim(),
      whatsappNumber: whatsappNumber.trim(),
      currency: 'USD',
      bannerColor: bannerColor.trim(),
      avatarText: avatarText.trim(),
      avatarSubtext: avatarSubtext.trim(),
      hideOutOfStock: hideOutOfStockSetting,
      bannerVideo,
    });
  };

  const handleAddCategorySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newCategoryName.trim()) {
      onAddCategory(newCategoryName.trim());
      setCategory(newCategoryName.trim());
      setNewCategoryName('');
      setShowNewCatInput(false);
    }
  };

  // Preset image collections
  const imagePresets = [
    { name: 'Pocket Powerbank', url: 'https://images.unsplash.com/photo-1609592424085-f5596667ff46?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.0.3' },
    { name: 'Grooming Razor', url: 'https://images.unsplash.com/photo-1621607512214-68297480165e?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.0.3' },
    { name: 'Transparent Charger', url: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.0.3' },
    { name: 'Premium Cable', url: 'https://images.unsplash.com/photo-1541667590928-18634acfea58?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.0.3' }
  ];

  // Calculated Stats
  const stats = React.useMemo(() => {
    const totalProducts = products.length;
    const activeOrders = orders.length;
    const completedOrders = orders.filter(o => o.status === 'Completed');
    const revenue = completedOrders.reduce((sum, o) => sum + o.totalPrice, 0);
    return { totalProducts, activeOrders, revenue };
  }, [products, orders]);

  return (
    <div className="mx-auto w-full max-w-5xl bg-white rounded-3xl border border-slate-200 shadow-sm flex flex-col overflow-hidden my-4">
      
      {/* Top Banner Header */}
      <div className="bg-[#0F172A] text-white p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 shrink-0">
        <div className="flex items-center gap-3">
          <div className="bg-[#FCD34D] text-slate-900 font-black p-2.5 rounded-lg leading-none flex items-center justify-center font-display text-lg shadow-sm">
            A
          </div>
          <div>
            <h1 className="font-display font-black text-lg tracking-tight text-white uppercase">
              Admin Control Center
            </h1>
            <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider mt-0.5">
              Linki E-Commerce System
            </p>
          </div>
        </div>

        {/* Inner Tabs navigation */}
        <div className="flex bg-[#1E293B] p-1 rounded-xl border border-white/5 self-start md:self-auto">
          <button
            onClick={() => setActiveTab('products')}
            id="tab-btn-products"
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === 'products'
                ? 'bg-[#FCD34D] text-[#0F172A] shadow-sm'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Products</span>
          </button>
          
          <button
            onClick={() => setActiveTab('orders')}
            id="tab-btn-orders"
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 relative ${
              activeTab === 'orders'
                ? 'bg-[#FCD34D] text-[#0F172A] shadow-sm'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <ClipboardList className="w-3.5 h-3.5" />
            <span>Orders</span>
            {orders.filter(o => o.status === 'Pending').length > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[8px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                {orders.filter(o => o.status === 'Pending').length}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            id="tab-btn-settings"
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === 'settings'
                ? 'bg-[#FCD34D] text-[#0F172A] shadow-sm'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Settings className="w-3.5 h-3.5" />
            <span>Store Settings</span>
          </button>
        </div>
      </div>

      {/* Overview Analytics Banner */}
      <div className="grid grid-cols-3 gap-4 bg-slate-50 p-6 border-b border-slate-100">
        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs flex items-center gap-3">
          <div className="bg-blue-50 p-2.5 rounded-xl text-blue-600">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Catalog</p>
            <p className="text-xl font-black text-slate-800 font-display mt-0.5">{stats.totalProducts} Items</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs flex items-center gap-3">
          <div className="bg-purple-50 p-2.5 rounded-xl text-purple-600">
            <ClipboardList className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Orders</p>
            <p className="text-xl font-black text-slate-800 font-display mt-0.5">{stats.activeOrders} Total</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs flex items-center gap-3">
          <div className="bg-green-50 p-2.5 rounded-xl text-green-600">
            <DollarSign className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total Sales</p>
            <p className="text-xl font-black text-slate-800 font-display mt-0.5">${stats.revenue.toFixed(2)}</p>
          </div>
        </div>
      </div>

      {/* MAIN CONTAINER BODY */}
      <div className="p-6 flex-1 bg-white">
        
        {/* ========================================== */}
        {/* TAB 1: ADD & MANAGE PRODUCTS               */}
        {/* ========================================== */}
        {activeTab === 'products' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* LEFT SIDE: ADD PRODUCT FORM */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <h2 className="text-lg font-extrabold text-slate-900 font-display flex items-center gap-2">
                  <Plus className="w-5 h-5 text-amber-500" />
                  <span>Add New Product</span>
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Fill in your product coordinates to deploy to the live store link.
                </p>
              </div>

              <form onSubmit={handleCreateProduct} className="space-y-4">
                {/* Product Name */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                    Product Name *
                  </label>
                  <input 
                    type="text" 
                    id="product-name-input"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required 
                    placeholder="e.g. Green Lion Pro Trim Duo" 
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-300 outline-none text-sm"
                  />
                </div>

                {/* Price and Category Row */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                      Price (USD) *
                    </label>
                    <input 
                      type="number" 
                      id="product-price-input"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      step="0.01" 
                      required 
                      placeholder="e.g. 25.00" 
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-300 outline-none text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 flex justify-between items-center">
                      <span>Category</span>
                      <button 
                        type="button"
                        onClick={() => setShowNewCatInput(!showNewCatInput)}
                        className="text-[10px] text-amber-600 hover:underline font-bold"
                      >
                        {showNewCatInput ? 'Cancel' : '+ New'}
                      </button>
                    </label>
                    
                    {!showNewCatInput ? (
                      <select 
                        id="product-category-select"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-300 outline-none text-sm"
                      >
                        {categories.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <div className="flex gap-1.5">
                        <input 
                          type="text" 
                          placeholder="Category name"
                          value={newCategoryName}
                          onChange={(e) => setNewCategoryName(e.target.value)}
                          className="flex-1 p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-amber-400"
                        />
                        <button 
                          type="button" 
                          onClick={handleAddCategorySubmit}
                          className="px-2.5 bg-amber-400 text-slate-900 rounded-lg text-xs font-bold"
                        >
                          Add
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                 {/* Photo / Image Local File Upload Dropzone */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                    Product Image
                  </label>
                  
                  {/* Drag and drop zone */}
                  <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all duration-200 ${
                      isDragging 
                        ? 'border-amber-400 bg-amber-50/50' 
                        : imageUrl 
                          ? 'border-slate-200 bg-slate-50/50' 
                          : 'border-slate-300 bg-slate-50 hover:bg-slate-100'
                    }`}
                  >
                    {/* Hidden file input */}
                    <input 
                      type="file" 
                      id="form-image-file" 
                      accept="image/*" 
                      ref={fileInputRef}
                      onChange={handleFileChange}
                      className="hidden" 
                    />

                    {imageUrl ? (
                      <div className="flex flex-col items-center justify-center space-y-3">
                        <div className="relative group w-24 h-24 bg-white border border-slate-200 rounded-lg p-1 shadow-sm overflow-hidden flex items-center justify-center">
                          <img 
                            src={imageUrl} 
                            alt="Preview" 
                            className="max-h-full max-w-full object-contain rounded"
                          />
                        </div>
                        <div className="text-xs text-slate-500 flex items-center gap-2">
                          <span className="font-semibold text-slate-700">Selected Image</span>
                          <button
                            type="button"
                            onClick={handleRemoveImage}
                            className="text-red-500 hover:text-red-700 font-bold bg-red-50 hover:bg-red-100 px-2 py-0.5 rounded-md transition"
                          >
                            Remove image
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center py-2 space-y-2">
                        <Image className="w-8 h-8 text-slate-400" />
                        <p className="text-xs text-slate-600 font-medium">
                          Click or drag to upload product image
                        </p>
                        <p className="text-[10px] text-slate-400">
                          PNG, JPG, or GIF up to 5MB
                        </p>
                      </div>
                    )}
                  </div>
                  
                  {/* Preset Quick select for demo */}
                  <div className="mt-2.5">
                    <span className="text-[10px] text-slate-400 font-bold block mb-1">
                      Quick Demo Presets:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {imagePresets.map((preset) => (
                        <button
                          key={preset.name}
                          type="button"
                          onClick={() => handlePresetImage(preset.url)}
                          className="text-[10px] bg-slate-100 hover:bg-slate-200 text-slate-600 px-2 py-1 rounded-md border border-slate-200 transition-all font-medium"
                        >
                          {preset.name}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                    Description (Optional)
                  </label>
                  <textarea 
                    id="product-desc-textarea"
                    rows={3} 
                    value={desc}
                    onChange={(e) => setDesc(e.target.value)}
                    placeholder="Optional specs, color options, or warranties details buyers should know..." 
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-300 outline-none text-sm"
                  />
                </div>

                {/* Product Variants (Add Product Form) */}
                <div className="border border-slate-200 rounded-xl p-4 bg-slate-50/50 space-y-3">
                  <span className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Product Options / Variants
                  </span>
                  
                  {variants.length > 0 && (
                    <div className="space-y-1.5 max-h-36 overflow-y-auto bg-white border border-slate-100 rounded-lg p-2">
                      {variants.map((v, i) => (
                        <div key={i} className="flex justify-between items-center text-xs p-1.5 hover:bg-slate-50 rounded border-b border-slate-100 last:border-0">
                          <div className="flex-1 min-w-0">
                            <span className="font-bold text-slate-800">{v.name}</span>
                            <span className="text-[10px] text-slate-400 font-mono ml-2">SKU: {v.sku}</span>
                            <span className="text-[10px] text-slate-500 ml-2">${v.price.toFixed(2)}</span>
                            {!v.inStock && <span className="text-[9px] bg-red-100 text-red-700 px-1 rounded ml-2 uppercase font-extrabold">No Stock</span>}
                          </div>
                          <button
                            type="button"
                            onClick={() => handleRemoveVariantFromForm(i)}
                            className="text-red-400 hover:text-red-600 font-bold px-1"
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="space-y-2 pt-1 border-t border-slate-100">
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Add New Variant option:</p>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={varName}
                        onChange={(e) => setVarName(e.target.value)}
                        placeholder="Option Name (e.g. 20,000mAh Black)"
                        className="p-2 bg-white border border-slate-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-amber-400"
                      />
                      <input
                        type="text"
                        value={varSku}
                        onChange={(e) => setVarSku(e.target.value)}
                        placeholder="SKU (e.g. PB-20K-BLK)"
                        className="p-2 bg-white border border-slate-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-amber-400 font-mono"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2 items-center">
                      <input
                        type="number"
                        value={varPrice}
                        onChange={(e) => setVarPrice(e.target.value)}
                        step="0.01"
                        placeholder="Variant Price ($)"
                        className="p-2 bg-white border border-slate-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-amber-400"
                      />
                      <label className="flex items-center gap-1.5 cursor-pointer text-[11px] font-bold text-slate-600 uppercase">
                        <input
                          type="checkbox"
                          checked={varInStock}
                          onChange={(e) => setVarInStock(e.target.checked)}
                          className="w-3.5 h-3.5 text-amber-500 rounded focus:ring-amber-400"
                        />
                        <span>In Stock</span>
                      </label>
                    </div>
                    <input
                      type="url"
                      value={varImage}
                      onChange={(e) => setVarImage(e.target.value)}
                      placeholder="Variant Image URL (Optional)"
                      className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-amber-400"
                    />
                    <button
                      type="button"
                      onClick={handleAddVariantToForm}
                      disabled={!varName.trim() || !varPrice}
                      className="w-full bg-slate-800 text-white text-xs py-2 rounded-lg font-bold hover:bg-slate-700 transition disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wider"
                    >
                      + Add Option
                    </button>
                  </div>
                </div>

                {/* Stock Quantity Input */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                    Stock Quantity
                  </label>
                  <input 
                    type="number" 
                    id="product-stock-quantity-input"
                    value={stockQuantity}
                    onChange={(e) => {
                      const val = e.target.value;
                      setStockQuantity(val);
                      if (val !== '' && parseInt(val) === 0) {
                        setInStock(false);
                      } else if (val !== '' && parseInt(val) > 0) {
                        setInStock(true);
                      }
                    }}
                    placeholder="e.g. 10" 
                    min="0"
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-300 outline-none text-sm font-semibold"
                  />
                </div>

                {/* In stock and visible toggles */}
                <div className="flex items-center gap-6 pt-1 bg-slate-50 p-3 rounded-xl border border-slate-150">
                  <label className="flex items-center gap-2 cursor-pointer text-xs font-extrabold text-slate-600 uppercase">
                    <input 
                      type="checkbox" 
                      id="product-stock-checkbox"
                      checked={inStock}
                      onChange={(e) => setInStock(e.target.checked)}
                      className="w-4 h-4 text-amber-500 border-slate-300 rounded focus:ring-amber-400"
                    /> 
                    <span>In Stock</span>
                  </label>
                  
                  <label className="flex items-center gap-2 cursor-pointer text-xs font-extrabold text-slate-600 uppercase">
                    <input 
                      type="checkbox" 
                      id="product-visible-checkbox"
                      checked={visible}
                      onChange={(e) => setVisible(e.target.checked)}
                      className="w-4 h-4 text-amber-500 border-slate-300 rounded focus:ring-amber-400"
                    /> 
                    <span>Visible in Catalog</span>
                  </label>
                </div>

                {/* Submits */}
                <div className="pt-2 flex gap-2">
                  <button 
                    type="submit" 
                    id="product-submit-btn"
                    className="flex-1 bg-[#FCD34D] text-[#0F172A] font-black py-3 rounded-xl hover:opacity-90 transition-all shadow-md shadow-yellow-500/10 font-display text-xs uppercase tracking-wider"
                  >
                    Add Product
                  </button>
                  <button 
                    type="reset" 
                    onClick={() => {
                      setName('');
                      setPrice('');
                      setDesc('');
                      setImageUrl('');
                      setInStock(true);
                      setVisible(true);
                    }}
                    className="px-5 border border-slate-200 rounded-xl hover:bg-slate-50 text-xs font-bold text-slate-500 transition-colors"
                  >
                    Clear
                  </button>
                </div>
              </form>
            </div>

            {/* RIGHT SIDE: MANAGE PRODUCTS LIST */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-extrabold text-slate-900 font-display">
                    Manage Products
                  </h2>
                  <p className="text-xs text-slate-500">
                    Audit existing catalog records. Edit details or remove items instantly.
                  </p>
                </div>
                <span className="text-xs font-mono font-bold bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full">
                  {products.length} Products
                </span>
              </div>

              {products.length === 0 ? (
                <div className="text-center py-16 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                  <p className="text-sm font-bold text-slate-600">No products in your catalog yet.</p>
                  <p className="text-xs text-slate-400 mt-1">Use the form on the left to add your first product!</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1">
                  {products.map((item) => {
                    const isEditing = editingProductId === item.id;
                    const isLowStock = item.inStock && item.stockQuantity !== undefined && item.stockQuantity > 0 && item.stockQuantity <= 5;
                    return (
                      <div 
                        key={item.id}
                        className={`p-4 border rounded-2xl transition-all ${
                          isEditing 
                            ? 'border-amber-400 bg-amber-50/20' 
                            : isLowStock
                              ? 'border-amber-300 bg-amber-50/30 hover:border-amber-400 hover:shadow-sm'
                              : 'border-slate-150 bg-white hover:border-slate-250 hover:shadow-xs'
                        }`}
                      >
                        {isEditing ? (
                          <div className="space-y-3">
                            <div className="grid grid-cols-2 gap-3">
                              <div>
                                <label className="text-[10px] font-bold text-slate-400 uppercase">Product Name</label>
                                <input 
                                  type="text" 
                                  value={editName}
                                  onChange={(e) => setEditName(e.target.value)}
                                  className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs font-bold mt-0.5"
                                />
                              </div>
                              <div>
                                <label className="text-[10px] font-bold text-slate-400 uppercase">Price ($)</label>
                                <input 
                                  type="number" 
                                  value={editPrice}
                                  onChange={(e) => setEditPrice(e.target.value)}
                                  className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs font-bold mt-0.5"
                                />
                              </div>
                            </div>

                            <div className="grid grid-cols-1 gap-3">
                              <div>
                                <label className="text-[10px] font-bold text-slate-400 uppercase">Category</label>
                                <select 
                                  value={editCategory}
                                  onChange={(e) => setEditCategory(e.target.value)}
                                  className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs mt-0.5"
                                >
                                  {categories.map((cat) => (
                                    <option key={cat} value={cat}>{cat}</option>
                                  ))}
                                </select>
                              </div>
                              <div>
                                <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Product Image</label>
                                <div
                                  onDragOver={handleEditDragOver}
                                  onDragLeave={handleEditDragLeave}
                                  onDrop={handleEditDrop}
                                  onClick={() => editFileInputRef.current?.click()}
                                  className={`border-2 border-dashed rounded-lg p-4 text-center cursor-pointer transition-all duration-200 ${
                                    isEditDragging 
                                      ? 'border-amber-400 bg-amber-50/50' 
                                      : editImageUrl 
                                        ? 'border-slate-200 bg-slate-50/50' 
                                        : 'border-slate-300 bg-slate-50 hover:bg-slate-100'
                                  }`}
                                >
                                  {/* Hidden edit file input */}
                                  <input 
                                    type="file" 
                                    id="edit-form-image-file" 
                                    accept="image/*" 
                                    ref={editFileInputRef}
                                    onChange={handleEditFileChange}
                                    className="hidden" 
                                  />

                                  {editImageUrl ? (
                                    <div className="flex flex-col items-center justify-center space-y-2">
                                      <div className="relative group w-16 h-16 bg-white border border-slate-200 rounded p-1 shadow-sm overflow-hidden flex items-center justify-center">
                                        <img 
                                          src={editImageUrl} 
                                          alt="Preview" 
                                          className="max-h-full max-w-full object-contain rounded"
                                        />
                                      </div>
                                      <div className="text-[11px] text-slate-500 flex items-center gap-2">
                                        <span className="font-semibold text-slate-700">Selected Image</span>
                                        <button
                                          type="button"
                                          onClick={handleEditRemoveImage}
                                          className="text-red-500 hover:text-red-700 font-bold bg-red-50 hover:bg-red-100 px-1.5 py-0.5 rounded transition"
                                        >
                                          Remove
                                        </button>
                                      </div>
                                    </div>
                                  ) : (
                                    <div className="flex flex-col items-center justify-center space-y-1 py-1">
                                      <Image className="w-6 h-6 text-slate-400" />
                                      <p className="text-[11px] text-slate-600 font-medium">
                                        Click or drag to upload product image
                                      </p>
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>

                            <div>
                              <label className="text-[10px] font-bold text-slate-400 uppercase">Stock Quantity</label>
                              <input 
                                type="number" 
                                value={editStockQuantity}
                                onChange={(e) => setEditStockQuantity(e.target.value)}
                                min="0"
                                className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs mt-0.5 font-semibold"
                              />
                            </div>

                            <div>
                              <label className="text-[10px] font-bold text-slate-400 uppercase">Description</label>
                              <textarea 
                                value={editDesc}
                                onChange={(e) => setEditDesc(e.target.value)}
                                rows={2}
                                className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs mt-0.5"
                              />
                            </div>

                            {/* Manage variants of editing product */}
                            <div className="border border-slate-200 rounded-lg p-3 bg-slate-50/50 space-y-2 mt-1">
                              <span className="block text-[10px] font-bold text-slate-500 uppercase">
                                Options / Variants ({editVariants.length})
                              </span>
                              
                              {editVariants.length > 0 && (
                                <div className="space-y-1 bg-white border border-slate-100 rounded p-1.5 max-h-28 overflow-y-auto">
                                  {editVariants.map((ev) => (
                                    <div key={ev.id} className="flex justify-between items-center text-[11px] p-1 border-b border-slate-50 last:border-0">
                                      <div className="flex-1 min-w-0 text-left">
                                        <span className="font-semibold text-slate-700">{ev.name}</span>
                                        <span className="text-[9px] text-slate-400 font-mono ml-2">SKU: {ev.sku}</span>
                                        <span className="text-[10px] font-bold text-slate-800 ml-2">${ev.price.toFixed(2)}</span>
                                        {!ev.inStock && <span className="text-[9px] bg-red-100 text-red-700 px-1 rounded ml-2 uppercase font-extrabold">No Stock</span>}
                                      </div>
                                      <button
                                        type="button"
                                        onClick={() => handleRemoveVariantFromEdit(ev.id)}
                                        className="text-red-500 hover:text-red-700 text-[10px]"
                                      >
                                        Delete
                                      </button>
                                    </div>
                                  ))}
                                </div>
                              )}

                              <div className="space-y-1.5 pt-1.5 border-t border-slate-200">
                                <p className="text-[9px] text-slate-400 font-bold uppercase text-left">Add Variant Option:</p>
                                <div className="grid grid-cols-2 gap-1.5">
                                  <input
                                    type="text"
                                    value={editVarName}
                                    onChange={(e) => setEditVarName(e.target.value)}
                                    placeholder="Option Name (e.g. 10,000mAh)"
                                    className="p-1.5 bg-white border border-slate-200 rounded text-[11px] outline-none"
                                  />
                                  <input
                                    type="text"
                                    value={editVarSku}
                                    onChange={(e) => setEditVarSku(e.target.value)}
                                    placeholder="Option SKU (Optional)"
                                    className="p-1.5 bg-white border border-slate-200 rounded text-[11px] outline-none font-mono"
                                  />
                                </div>
                                <div className="grid grid-cols-2 gap-1.5 items-center">
                                  <input
                                    type="number"
                                    value={editVarPrice}
                                    onChange={(e) => setEditVarPrice(e.target.value)}
                                    step="0.01"
                                    placeholder="Option Price ($)"
                                    className="p-1.5 bg-white border border-slate-200 rounded text-[11px] outline-none"
                                  />
                                  <label className="flex items-center gap-1 cursor-pointer text-[10px] font-bold text-slate-500 uppercase">
                                    <input
                                      type="checkbox"
                                      checked={editVarInStock}
                                      onChange={(e) => setEditVarInStock(e.target.checked)}
                                      className="w-3 h-3 text-amber-500 rounded focus:ring-amber-400"
                                    />
                                    <span>In Stock</span>
                                  </label>
                                </div>
                                <input
                                  type="url"
                                  value={editVarImage}
                                  onChange={(e) => setEditVarImage(e.target.value)}
                                  placeholder="Option Image URL (Optional)"
                                  className="w-full p-1.5 bg-white border border-slate-200 rounded text-[11px] outline-none"
                                />
                                <button
                                  type="button"
                                  onClick={handleAddVariantToEdit}
                                  disabled={!editVarName.trim() || !editVarPrice}
                                  className="w-full bg-slate-700 text-white text-[10px] py-1.5 rounded font-bold hover:bg-slate-600 transition disabled:opacity-50"
                                >
                                  + Add Variant Option
                                </button>
                              </div>
                            </div>

                            <div className="flex justify-end gap-2 pt-1">
                              <button
                                onClick={() => handleSaveEdit(item)}
                                className="bg-slate-900 text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1"
                              >
                                <Check className="w-3.5 h-3.5" /> Save
                              </button>
                              <button
                                onClick={() => setEditingProductId(null)}
                                className="border border-slate-200 px-3 py-1.5 rounded-lg text-xs font-bold text-slate-500"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex gap-3 justify-between items-start">
                            <div className="flex gap-3 min-w-0">
                              {/* Product Thumbnail representation */}
                              <div className="w-14 h-14 bg-slate-50 border border-slate-150 rounded-xl overflow-hidden flex items-center justify-center flex-shrink-0 relative">
                                {item.image ? (
                                  <img 
                                    src={item.image} 
                                    alt={item.name} 
                                    className="max-h-full max-w-full object-contain"
                                    referrerPolicy="no-referrer"
                                  />
                                ) : (
                                  <span className="text-[9px] font-extrabold text-slate-400">Box</span>
                                )}
                              </div>
                              
                              <div className="min-w-0">
                                <div className="flex items-center gap-1.5 flex-wrap">
                                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                                    {item.category}
                                  </span>
                                  {!item.inStock && (
                                    <span className="text-[8px] bg-red-50 text-red-600 font-extrabold px-1.5 py-0.5 rounded uppercase">
                                      Out of Stock
                                    </span>
                                  )}
                                  {isLowStock && (
                                    <span className="text-[8px] bg-amber-100 text-amber-800 font-extrabold px-1.5 py-0.5 rounded uppercase flex items-center gap-1 border border-amber-200">
                                      ⚠️ Low Stock ({item.stockQuantity} Left)
                                    </span>
                                  )}
                                  {!item.visible && (
                                    <span className="text-[8px] bg-slate-100 text-slate-500 font-extrabold px-1.5 py-0.5 rounded uppercase flex items-center gap-0.5">
                                      <EyeOff className="w-2.5 h-2.5" /> Hidden
                                    </span>
                                  )}
                                </div>
                                <h3 className="font-bold text-slate-800 text-sm truncate max-w-xs md:max-w-md mt-0.5">
                                  {item.name}
                                </h3>
                                <div className="flex items-center gap-3 mt-1 flex-wrap">
                                  <p className="text-xs font-display font-extrabold text-slate-900">
                                    ${item.price.toFixed(2)}
                                  </p>
                                  <span className="text-[10px] text-slate-400">|</span>
                                  <p className="text-[10px] text-slate-500 font-mono">
                                    Stock: <span className={`font-bold ${isLowStock ? 'text-amber-600' : (!item.inStock || item.stockQuantity === 0) ? 'text-red-600' : 'text-slate-700'}`}>{item.stockQuantity !== undefined ? `${item.stockQuantity} units` : 'Unlimited'}</span>
                                  </p>
                                </div>

                                {/* Variants Summary display */}
                                {item.variants && item.variants.length > 0 && (
                                  <div className="flex flex-wrap items-center gap-1 mt-2">
                                    <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Options:</span>
                                    {item.variants.map((v) => (
                                      <span key={v.id} className="text-[9px] bg-slate-50 text-slate-700 px-1.5 py-0.2 rounded border border-slate-150">
                                        {v.name} (${v.price.toFixed(2)})
                                      </span>
                                    ))}
                                  </div>
                                )}

                                {/* Reviews & Ratings Summary for Admin */}
                                {item.reviews && item.reviews.length > 0 ? (
                                  <div className="mt-3.5 border-t border-slate-100 pt-2">
                                    <span className="text-[9px] font-bold text-slate-400 uppercase block mb-1">
                                      Customer Reviews ({item.reviews.length})
                                    </span>
                                    <div className="space-y-1.5 max-h-24 overflow-y-auto">
                                      {item.reviews.map((rev) => (
                                        <div key={rev.id} className="text-[11px] bg-slate-50 p-1.5 rounded border border-slate-100 text-left">
                                          <div className="flex justify-between items-center text-slate-600 font-bold">
                                            <span>{rev.customerName || 'Anonymous'}</span>
                                            <span className="text-amber-500">{'★'.repeat(rev.rating)}{'☆'.repeat(5 - rev.rating)}</span>
                                          </div>
                                          <p className="text-slate-500 italic mt-0.5">"{rev.comment}"</p>
                                          <span className="text-[8px] text-slate-400 font-mono mt-0.5 block">{new Date(rev.createdAt).toLocaleDateString()}</span>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                ) : (
                                  <p className="text-[10px] text-slate-400 italic mt-2 text-left">No reviews yet for this product.</p>
                                )}
                              </div>
                            </div>

                            {/* Control toggles and actions */}
                            <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
                              <div className="flex gap-1">
                                <button
                                  onClick={() => handleStartEdit(item)}
                                  title="Edit details"
                                  className="p-1.5 hover:bg-slate-50 rounded-lg text-slate-500 hover:text-slate-900 border border-transparent hover:border-slate-250 transition-all"
                                >
                                  <Edit2 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => onDeleteProduct(item.id)}
                                  title="Delete product"
                                  className="p-1.5 hover:bg-red-50 rounded-lg text-red-400 hover:text-red-600 border border-transparent hover:border-red-150 transition-all"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>

                              <div className="flex items-center gap-2">
                                <button
                                  onClick={() => onUpdateProduct({ ...item, inStock: !item.inStock })}
                                  className={`text-[9px] font-bold px-2 py-1 rounded border transition-colors ${
                                    item.inStock 
                                      ? 'bg-green-50 text-green-700 border-green-200 hover:bg-green-100' 
                                      : 'bg-red-50 text-red-700 border-red-200 hover:bg-red-100'
                                  }`}
                                >
                                  {item.inStock ? 'In Stock' : 'No Stock'}
                                </button>

                                <button
                                  onClick={() => onUpdateProduct({ ...item, visible: !item.visible })}
                                  className={`text-[9px] font-bold px-2 py-1 rounded border transition-colors ${
                                    item.visible 
                                      ? 'bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100' 
                                      : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
                                  }`}
                                >
                                  {item.visible ? 'Visible' : 'Hidden'}
                                </button>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

          </div>
        )}

        {/* ========================================== */}
        {/* TAB 2: SIMULATED ORDERS LIST HISTORY       */}
        {/* ========================================== */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-lg font-extrabold text-slate-900 font-display flex items-center gap-2">
                  <ClipboardList className="w-5 h-5 text-amber-500" />
                  <span>Incoming Store Orders</span>
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Check logs of orders generated via this app. Customers clicked standard deep-links.
                </p>
              </div>
              <span className="text-xs font-mono font-bold bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full">
                {orders.length} Records
              </span>
            </div>

            {orders.length === 0 ? (
              <div className="text-center py-20 bg-slate-50 rounded-2xl border border-dashed border-slate-200 max-w-lg mx-auto">
                <ShoppingBag className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <h3 className="font-bold text-slate-700 text-sm">No orders found</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Once users place an order via the customer storefront, details are saved in this history.
                </p>
              </div>
            ) : (
              <div className="border border-slate-100 rounded-2xl overflow-hidden divide-y divide-slate-100">
                {orders.map((order) => (
                  <div key={order.id} className="p-4 bg-white hover:bg-slate-50/50 transition duration-150">
                    <div className="flex flex-col md:flex-row justify-between md:items-center gap-2 mb-3">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-slate-500">
                          #{order.id.slice(-6).toUpperCase()}
                        </span>
                        <span className="text-xs text-slate-400">
                          {new Date(order.createdAt).toLocaleString()}
                        </span>
                      </div>
                      
                      {/* Status selectors */}
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-400">Status:</span>
                        <select
                          value={order.status}
                          onChange={(e) => onUpdateOrderStatus(order.id, e.target.value as any)}
                          className={`text-xs font-bold p-1 rounded border outline-none ${
                            order.status === 'Pending' 
                              ? 'bg-amber-50 text-amber-700 border-amber-200' 
                              : order.status === 'Completed'
                              ? 'bg-green-50 text-green-700 border-green-200'
                              : 'bg-red-50 text-red-700 border-red-200'
                          }`}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Completed">Completed</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {/* Customer Info */}
                      <div className="space-y-1 bg-slate-50 p-3 rounded-xl border border-slate-100">
                        <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider flex items-center gap-1">
                          👤 Customer
                        </p>
                        <p className="text-sm font-bold text-slate-800">{order.customerName}</p>
                        <p className="text-xs text-slate-500 font-mono">{order.customerPhone}</p>
                        <p className="text-xs text-slate-500 mt-1">{order.customerAddress}</p>
                      </div>

                      {/* Items */}
                      <div className="md:col-span-2 space-y-1.5">
                        <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                          🛍️ Ordered Items
                        </p>
                        <div className="space-y-1">
                          {order.items.map((item, idx) => (
                            <div key={idx} className="flex justify-between items-center text-xs">
                              <span className="text-slate-600 font-medium">
                                <strong className="text-slate-900 font-bold">{item.quantity}x</strong> {item.productName}
                              </span>
                              <span className="font-mono font-bold text-slate-800">
                                ${(item.priceAtOrder * item.quantity).toFixed(2)}
                              </span>
                            </div>
                          ))}
                        </div>
                        <div className="border-t border-slate-100 pt-1.5 flex justify-between items-center mt-2">
                          <span className="text-xs font-bold text-slate-500">Order Revenue:</span>
                          <span className="text-sm font-black text-slate-900 font-display">
                            ${order.totalPrice.toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ========================================== */}
        {/* TAB 3: STORE CUSTOMIZATION SETTINGS        */}
        {/* ========================================== */}
        {activeTab === 'settings' && (
          <div className="max-w-2xl space-y-6">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900 font-display flex items-center gap-2">
                <Store className="w-5 h-5 text-amber-500" />
                <span>Branding & Coordinates Customizer</span>
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Customize your store name, description, WhatsApp destination number, and branding appearance.
              </p>
            </div>

            <form onSubmit={handleSaveSettingsSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Store Name */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                    Store Title Name *
                  </label>
                  <input 
                    type="text" 
                    id="setting-storename-input"
                    value={storeName}
                    onChange={(e) => setStoreName(e.target.value)}
                    required
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-300 outline-none text-sm font-bold"
                  />
                </div>

                {/* WhatsApp number */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                    <span>WhatsApp Phone Number *</span>
                    <HelpCircle className="w-3 h-3 text-slate-400 cursor-help" title="Enter standard country-code format (e.g., 96170123456)" />
                  </label>
                  <input 
                    type="tel" 
                    id="setting-whatsapp-input"
                    value={whatsappNumber}
                    onChange={(e) => setWhatsappNumber(e.target.value)}
                    required
                    placeholder="96170123456"
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-300 outline-none text-sm font-mono"
                  />
                  <span className="text-[10px] text-slate-400 font-semibold mt-1 block">
                    No symbols or plus sign (e.g., 96170123456 for Lebanon).
                  </span>
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                  Store Description
                </label>
                <textarea 
                  id="setting-desc-input"
                  value={storeDesc}
                  onChange={(e) => setStoreDesc(e.target.value)}
                  rows={2}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-300 outline-none text-sm"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
                {/* Banner Color */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                    Banner Theme Color
                  </label>
                  <div className="flex gap-2">
                    <input 
                      type="color" 
                      id="setting-color-picker"
                      value={bannerColor.startsWith('#') ? bannerColor : '#FCD34D'}
                      onChange={(e) => setBannerColor(e.target.value)}
                      className="w-10 h-10 border border-slate-300 rounded-lg cursor-pointer flex-shrink-0"
                    />
                    <input 
                      type="text" 
                      id="setting-color-text"
                      value={bannerColor}
                      onChange={(e) => setBannerColor(e.target.value)}
                      className="flex-1 p-2 bg-white border border-slate-200 rounded-lg text-xs font-mono"
                    />
                  </div>
                </div>

                {/* Avatar text */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                    Avatar Logo Title
                  </label>
                  <input 
                    type="text" 
                    id="setting-avatar-text-input"
                    value={avatarText}
                    onChange={(e) => setAvatarText(e.target.value)}
                    maxLength={10}
                    placeholder="ON ALAA"
                    className="w-full p-2.5 bg-white border border-slate-200 rounded-lg text-xs font-bold"
                  />
                </div>

                {/* Avatar subtext */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                    Avatar Logo Subtitle
                  </label>
                  <input 
                    type="text" 
                    id="setting-avatar-subtext-input"
                    value={avatarSubtext}
                    onChange={(e) => setAvatarSubtext(e.target.value)}
                    maxLength={10}
                    placeholder="STORE"
                    className="w-full p-2.5 bg-white border border-slate-200 rounded-lg text-xs font-bold"
                  />
                </div>
              </div>

              {/* Storefront Banner Video Customizer */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Storefront Banner Video
                </label>
                <div
                  onDragOver={handleBannerVideoDragOver}
                  onDragLeave={handleBannerVideoDragLeave}
                  onDrop={handleBannerVideoDrop}
                  onClick={() => bannerVideoInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all duration-200 ${
                    isBannerDragging 
                      ? 'border-amber-400 bg-amber-50/50 shadow-inner' 
                      : bannerVideo 
                        ? 'border-slate-200 bg-slate-50/50' 
                        : 'border-[#FCD34D] bg-[#FCD34D]/10 hover:bg-[#FCD34D]/20'
                  }`}
                >
                  <input 
                    type="file" 
                    id="admin-banner-video" 
                    accept="video/*" 
                    ref={bannerVideoInputRef}
                    onChange={handleBannerVideoChange}
                    className="hidden" 
                  />

                  {bannerVideo ? (
                    <div className="flex flex-col items-center justify-center space-y-3">
                      {/* Video Preview Container */}
                      <div className="relative group w-full max-w-xs h-32 bg-black border border-slate-200 rounded-lg overflow-hidden shadow-sm flex items-center justify-center">
                        <video 
                          src={bannerVideo} 
                          autoPlay 
                          loop 
                          muted 
                          playsInline
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-2 right-2 z-10">
                          <button
                            type="button"
                            onClick={handleClearBannerVideo}
                            className="text-white bg-red-600 hover:bg-red-700 font-extrabold px-2 py-1 rounded-md text-[10px] shadow-md transition uppercase tracking-wider flex items-center gap-1"
                          >
                            <Trash2 className="w-3 h-3" /> Clear Video
                          </button>
                        </div>
                      </div>
                      <p className="text-[11px] text-slate-500 font-semibold uppercase tracking-wider">
                        Active Banner Promo Video Live Preview
                      </p>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center py-4 space-y-2.5">
                      <div className="p-3 bg-amber-100 rounded-full text-amber-600">
                        <Video className="w-6 h-6 animate-pulse" />
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs text-slate-700 font-extrabold uppercase tracking-wide">
                          Click or Drag to upload Banner Promo Video
                        </p>
                        <p className="text-[10px] text-slate-400 font-medium">
                          Accepts high quality video files (MP4, WebM, etc.)
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Logo Design Live Preview */}
              <div className="border border-dashed border-slate-200 rounded-xl p-4 bg-slate-50/50 flex flex-col items-center justify-center space-y-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Logo Live Preview
                </span>
                <div className="bg-white p-2 rounded-full shadow-lg border border-slate-100/80 flex items-center justify-center">
                  <div className="bg-white rounded-full w-20 h-20 flex flex-col justify-center items-center select-none overflow-hidden leading-none border border-slate-50">
                    {/* "ON ALAA" Row */}
                    <div className="flex items-center justify-center gap-0.5">
                      {avatarText.toUpperCase().startsWith('O') ? (
                        <>
                          {/* Custom 'O' with Play icon */}
                          <div className="w-4.5 h-4.5 bg-[#FF0000] rounded-full flex items-center justify-center shrink-0 shadow-xs">
                            <div className="w-0 h-0 border-t-[3.5px] border-t-transparent border-b-[3.5px] border-b-transparent border-l-[6px] border-l-white ml-[0.5px]" />
                          </div>
                          {/* Rest of the text in bold red */}
                          <span className="text-xs font-black tracking-tight text-[#FF0000] font-sans uppercase">
                            {avatarText.toUpperCase().substring(1)}
                          </span>
                        </>
                      ) : (
                        <span className="text-xs font-black tracking-tight text-[#FF0000] font-sans uppercase">
                          {avatarText}
                        </span>
                      )}
                    </div>
                    
                    {/* "STORE" Row */}
                    <span className="text-[10px] font-black tracking-[0.25em] text-black font-sans uppercase mt-1 mr-[-0.25em]">
                      {avatarSubtext || 'STORE'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Global Catalog Setting */}
              <div className="bg-slate-50 border border-slate-150 rounded-xl p-4 space-y-3">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  Global Catalog Setting
                </span>
                <label className="flex items-start gap-2.5 cursor-pointer select-none">
                  <input 
                    type="checkbox"
                    checked={hideOutOfStockSetting}
                    onChange={(e) => setHideOutOfStockSetting(e.target.checked)}
                    className="w-4 h-4 text-slate-900 bg-white border-slate-200 rounded focus:ring-amber-300 focus:ring-2 mt-0.5 cursor-pointer transition-colors"
                  />
                  <div>
                    <span className="text-xs font-bold text-slate-700 block uppercase tracking-wide">
                      Hide Out of Stock by Default
                    </span>
                    <span className="text-[10px] text-slate-400 block mt-0.5 font-medium leading-relaxed">
                      Automatically hide products from the public storefront as soon as they go out of stock or hit 0 quantity.
                    </span>
                  </div>
                </label>
              </div>

              {/* Save Button */}
              <button
                type="submit"
                id="save-settings-btn"
                className="bg-[#FCD34D] hover:opacity-90 text-[#0F172A] font-black py-3 px-6 rounded-xl transition duration-150 shadow-md font-display flex items-center gap-2 uppercase tracking-wider text-xs"
              >
                <Check className="w-4 h-4 stroke-[3]" />
                <span>Save Store Configurations</span>
              </button>
            </form>
          </div>
        )}

      </div>
    </div>
  );
}
