import React, { useState } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { Plus, Edit2, Trash2, Search, PackageOpen } from 'lucide-react';

export default function ProductMaster() {
  const { products, addProduct, updateProduct, deleteProduct } = useDashboard();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  
  // Form State
  const [formState, setFormState] = useState({
    name: '',
    category: 'Fish',
    unit: 'kg',
    defaultQty: '',
    status: 'Active'
  });

  const categories = ['Fish', 'Crab', 'Prawns', 'Lobster', 'Other'];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim()) {
      alert("Product Name is required");
      return;
    }

    if (isEditing) {
      updateProduct({ ...formState, id: editingId });
      setIsEditing(false);
      setEditingId(null);
    } else {
      // Check for duplicate name
      const isDuplicate = products.some(p => p.name.toLowerCase() === formState.name.toLowerCase());
      if (isDuplicate) {
        alert("A product with this name already exists.");
        return;
      }
      addProduct(formState);
    }

    // Reset Form
    setFormState({
      name: '',
      category: 'Fish',
      unit: 'kg',
      defaultQty: '',
      status: 'Active'
    });
  };

  const handleEdit = (prod) => {
    setIsEditing(true);
    setEditingId(prod.id);
    setFormState({
      name: prod.name,
      category: prod.category,
      unit: prod.unit,
      defaultQty: prod.defaultQty,
      status: prod.status
    });
  };

  const handleDelete = (id, name) => {
    if (window.confirm(`Are you sure you want to delete "${name}"? This will remove it from all stock lists.`)) {
      deleteProduct(id);
    }
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6 bg-white shadow-xl rounded-2xl p-4 sm:p-6 md:p-8 border border-gray-200">
      
      {/* Page Title */}
      <div className="border-b border-gray-200 pb-4 mb-6">
        <h2 className="text-[22px] font-bold text-primary tracking-wide">Product Inventory Master</h2>
        <p className="text-[15px] text-gray-500 mt-1">Manage standard seafood offerings. Newly added products appear in the Stock and Sales forms immediately.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Form: Add / Edit Product */}
        <div className="lg:col-span-1 bg-gray-50 p-6 rounded-xl border border-gray-200 h-fit">
          <h3 className="font-bold text-[18px] text-primary pb-3 border-b mb-4 flex items-center gap-2">
            <PackageOpen size={18} />
            {isEditing ? "Edit Seafood Product" : "Add New Seafood Product"}
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4 text-[15px]">
            <div>
              <label className="block text-gray-700 font-bold mb-1">Product Name</label>
              <input
                type="text"
                placeholder="E.g., Tiger Prawns XXL"
                value={formState.name}
                onChange={(e) => setFormState(prev => ({ ...prev, name: e.target.value }))}
                className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:border-primary bg-white text-[15px] font-semibold"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-bold mb-1">Category</label>
              <select
                value={formState.category}
                onChange={(e) => setFormState(prev => ({ ...prev, category: e.target.value }))}
                className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:border-primary bg-white text-[15px]"
              >
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 font-bold mb-1">Stock Unit</label>
                <select
                  value={formState.unit}
                  onChange={(e) => setFormState(prev => ({ ...prev, unit: e.target.value }))}
                  className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:border-primary bg-white text-[15px]"
                >
                  <option value="kg">kg (Kilogram)</option>
                  <option value="packet">packet</option>
                  <option value="pcs">pcs (pieces)</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-1">Default Qty (kg)</label>
                <input
                  type="number"
                  placeholder="Optional"
                  value={formState.defaultQty}
                  onChange={(e) => setFormState(prev => ({ ...prev, defaultQty: e.target.value }))}
                  className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:border-primary bg-white text-[15px]"
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-700 font-bold mb-1">Status</label>
              <select
                value={formState.status}
                onChange={(e) => setFormState(prev => ({ ...prev, status: e.target.value }))}
                className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:border-primary bg-white text-[15px]"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            <div className="flex gap-2 pt-2 text-[15px] font-bold">
              <button
                type="submit"
                className="flex-grow bg-secondary hover:bg-secondary-dark text-white p-2.5 rounded-lg shadow transition-colors"
              >
                {isEditing ? "Save Changes" : "Create Product"}
              </button>
              {isEditing && (
                <button
                  type="button"
                  onClick={() => {
                    setIsEditing(false);
                    setFormState({ name: '', category: 'Fish', unit: 'kg', defaultQty: '', status: 'Active' });
                  }}
                  className="bg-gray-300 hover:bg-gray-400 text-gray-700 p-2.5 rounded-lg transition-colors"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Right Columns: Products Grid List */}
        <div className="lg:col-span-2 space-y-4">
          
          {/* Live Search */}
          <div className="relative">
            <Search className="absolute left-3 top-3 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search product inventory by name or category..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-xl text-[15px] focus:outline-none focus:border-primary bg-white"
            />
          </div>

          {/* List Wrapper */}
          <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm bg-white">
            <div className="max-h-[500px] overflow-y-auto">
              <table className="w-full text-left border-collapse text-[15px]">
                <thead>
                  <tr className="bg-gray-100 text-gray-700 border-b border-gray-200 font-bold text-[15px]">
                    <th className="p-3">PRODUCT</th>
                    <th className="p-3 text-center">CATEGORY</th>
                    <th className="p-3 text-center">UNIT</th>
                    <th className="p-3 text-center">STATUS</th>
                    <th className="p-3 w-24 text-center">ACTIONS</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.map((prod) => (
                    <tr key={prod.id} className="border-b border-gray-100 hover:bg-blue-50/20 transition-colors">
                      <td className="p-3 font-semibold text-gray-800">{prod.name}</td>
                      <td className="p-3 text-center text-gray-600 font-medium">{prod.category}</td>
                      <td className="p-3 text-center text-gray-600 uppercase font-bold text-xs">{prod.unit}</td>
                      <td className="p-3 text-center">
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                          prod.status === 'Active' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {prod.status}
                        </span>
                      </td>
                      <td className="p-3 text-center flex items-center justify-center gap-2">
                        <button
                          onClick={() => handleEdit(prod)}
                          className="text-blue-600 hover:text-blue-800 p-1 hover:bg-blue-50 rounded"
                          title="Edit Product"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(prod.id, prod.name)}
                          className="text-red-500 hover:text-red-700 p-1 hover:bg-red-50 rounded"
                          title="Delete Product"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {filteredProducts.length === 0 && (
                    <tr>
                      <td colSpan="5" className="p-6 text-center text-gray-400 italic">No products found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
