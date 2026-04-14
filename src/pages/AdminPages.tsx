import React, { useState } from 'react';
import { Card, Badge, Button, Modal, Input } from '../components_2/ui';
import { 
  TrendingUp, 
  Package, 
  ShoppingCart, 
  Users as UsersIcon,
  Plus,
  Edit,
  Trash2,
  MoreVertical,
  ChevronRight,
  ArrowLeft,
  Truck,
  CheckCircle2,
  Clock,
  Box,
  Save,
  Camera,
  Settings,
  Shield,
  Bell,
  User,
  Mail
} from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const chartData = [
  { name: 'Mon', revenue: 4000, orders: 24 },
  { name: 'Tue', revenue: 3000, orders: 18 },
  { name: 'Wed', revenue: 2000, orders: 15 },
  { name: 'Thu', revenue: 2780, orders: 20 },
  { name: 'Fri', revenue: 1890, orders: 12 },
  { name: 'Sat', revenue: 2390, orders: 25 },
  { name: 'Sun', revenue: 3490, orders: 30 },
];

// --- DASHBOARD OVERVIEW ---
export const DashboardOverview = () => {
  const stats = [
    { label: 'Today Revenue', value: '₹45,280', change: '+12.5%', icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Active Orders', value: '24', change: '+2', icon: ShoppingCart, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Total Products', value: '1,284', change: '5 New', icon: Package, color: 'text-[#D67D3E]', bg: 'bg-orange-50' },
    { label: 'Customer Base', value: '890', change: '+14', icon: UsersIcon, color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-[#4A4A4A]">Executive Dashboard</h2>
          <p className="text-gray-500">Business overview for Sri Ram Traders.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="bg-white">Export Report</Button>
          <Button>Real-time View</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <Card key={i} className="relative overflow-hidden group hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${stat.bg} ${stat.color} group-hover:scale-110 transition-transform`}>
                <stat.icon size={24} />
              </div>
              <Badge variant="success">{stat.change}</Badge>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">{stat.label}</p>
              <h3 className="text-2xl font-black text-[#4A4A4A] mt-1">{stat.value}</h3>
            </div>
            <div className="absolute -bottom-2 -right-2 opacity-5 group-hover:opacity-10 transition-opacity">
              <stat.icon size={80} />
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between mb-8">
            <h4 className="text-lg font-bold text-[#4A4A4A]">Revenue Analytics</h4>
            <div className="flex bg-gray-100 p-1 rounded-lg">
              <button className="px-3 py-1 text-xs font-bold bg-white rounded-md shadow-sm">Weekly</button>
              <button className="px-3 py-1 text-xs font-bold text-gray-500">Monthly</button>
            </div>
          </div>
          <div className="h-[300px] w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#D67D3E" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#D67D3E" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Area type="monotone" dataKey="revenue" stroke="#D67D3E" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="flex flex-col">
          <h4 className="text-lg font-bold text-[#4A4A4A] mb-6">Popular Categories</h4>
          <div className="flex-1 space-y-6">
            {[
              { name: 'Construction Materials', val: 75, color: 'bg-[#D67D3E]' },
              { name: 'Electrical Supplies', val: 62, color: 'bg-blue-500' },
              { name: 'Industrial Tools', val: 48, color: 'bg-green-500' },
              { name: 'Plumbing & PVC', val: 30, color: 'bg-purple-500' },
            ].map((cat, i) => (
              <div key={i}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-semibold text-gray-700">{cat.name}</span>
                  <span className="text-gray-500 font-bold">{cat.val}%</span>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className={`h-full ${cat.color} rounded-full transition-all duration-1000`} style={{width: `${cat.val}%`}} />
                </div>
              </div>
            ))}
          </div>
          <Button variant="outline" className="mt-8">View Category Report</Button>
        </Card>
      </div>
    </div>
  );
};

// --- PRODUCTS PAGE ---
export const ProductsPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);

  const products = [
    { id: 1, name: 'Premium Copper Wire', category: 'Electrical', price: '12400', status: 'Active', stock: 45, img: 'https://images.unsplash.com/photo-1718248648359-2a3a5fc579c8' },
    { id: 2, name: 'Heavy Duty Drill', category: 'Tools', price: '4500', status: 'Active', stock: 12, img: 'https://images.unsplash.com/photo-1606824722920-4c652a70f348' },
    { id: 3, name: 'PVC Pipe Bundle', category: 'Plumbing', price: '2300', status: 'Inactive', stock: 0, img: 'https://images.unsplash.com/photo-1760863264233-99639e897e36' },
    { id: 4, name: 'Steel Bearings', category: 'Mechanical', price: '850', status: 'Active', stock: 120, img: 'https://images.unsplash.com/photo-1617386124435-9eb3935b1e11' },
  ];

  const handleEdit = (product: any) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#4A4A4A]">Inventory Management</h2>
          <p className="text-gray-500">Total {products.length} products listed.</p>
        </div>
        <Button onClick={handleAdd}>
          <Plus size={20} /> Add New Product
        </Button>
      </div>

      <Card className="!p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Product</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Category</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Price</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Stock</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 border border-gray-100 bg-gray-50">
                        <ImageWithFallback src={product.img} alt={product.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="font-semibold text-[#4A4A4A]">{product.name}</p>
                        <p className="text-xs text-gray-400">#PRD-{product.id}00</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant="neutral">{product.category}</Badge>
                  </td>
                  <td className="px-6 py-4 font-bold text-[#4A4A4A]">₹{Number(product.price).toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className={`text-sm font-semibold ${product.stock < 15 ? 'text-red-500' : 'text-gray-600'}`}>
                        {product.stock} units
                      </span>
                      {product.stock < 15 && <span className="text-[10px] text-red-500 font-bold uppercase">Low Stock</span>}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant={product.status === 'Active' ? 'success' : 'error'}>
                      {product.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        onClick={() => handleEdit(product)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      >
                        <Edit size={16} />
                      </button>
                      <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title={editingProduct ? "Edit Product" : "Add New Product"}
        footer={
          <div className="flex gap-3 justify-end">
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button onClick={() => setIsModalOpen(false)}>
              {editingProduct ? "Save Changes" : "Create Product"}
            </Button>
          </div>
        }
      >
        <div className="space-y-4">
          <div className="flex flex-col items-center gap-4 mb-6">
            <div className="w-32 h-32 bg-gray-100 rounded-2xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center text-gray-400 overflow-hidden group relative">
              {editingProduct ? (
                <ImageWithFallback src={editingProduct.img} className="w-full h-full object-cover" />
              ) : (
                <>
                  <Camera size={32} />
                  <span className="text-xs mt-1">Upload Photo</span>
                </>
              )}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity cursor-pointer">
                <Plus className="text-white" />
              </div>
            </div>
          </div>
          
          <Input label="Product Name" defaultValue={editingProduct?.name} placeholder="e.g. Industrial Drill" />
          
          <div className="grid grid-cols-2 gap-4">
            <Input label="Category" as="select" defaultValue={editingProduct?.category}>
              <option value="Electrical">Electrical</option>
              <option value="Tools">Tools</option>
              <option value="Plumbing">Plumbing</option>
              <option value="Mechanical">Mechanical</option>
            </Input>
            <Input label="Price (₹)" type="number" defaultValue={editingProduct?.price} />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <Input label="Current Stock" type="number" defaultValue={editingProduct?.stock} />
            <Input label="Status" as="select" defaultValue={editingProduct?.status}>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </Input>
          </div>
          
          <Input label="Description" as="textarea" placeholder="Detailed product specifications..." />
        </div>
      </Modal>
    </div>
  );
};

// --- ORDERS PAGE ---
export const OrdersPage = () => {
  const [selectedOrder, setSelectedOrder] = useState<any>(null);

  const orders = [
    { id: 'ORD-9821', customer: 'Rajesh Kumar', email: 'rajesh@gmail.com', phone: '+91 98765 43210', date: 'Jan 30, 2026', total: '₹15,200', status: 'Shipped', items: 3 },
    { id: 'ORD-9820', customer: 'Anita Sharma', email: 'anita.s@biz.com', phone: '+91 98765 43211', date: 'Jan 30, 2026', total: '₹2,450', status: 'Delivered', items: 1 },
    { id: 'ORD-9819', customer: 'Vijay Enterprises', email: 'order@vijay.in', phone: '+91 98765 43212', date: 'Jan 29, 2026', total: '₹84,000', status: 'Processing', items: 12 },
    { id: 'ORD-9818', customer: 'Mohit Singh', email: 'mohit@work.com', phone: '+91 98765 43213', date: 'Jan 28, 2026', total: '₹5,600', status: 'Processing', items: 2 },
  ];

  const orderStatuses = [
    { label: 'Order Placed', date: 'Jan 28, 10:30 AM', icon: Box, active: true, done: true },
    { label: 'Processing', date: 'Jan 28, 02:15 PM', icon: Clock, active: true, done: true },
    { label: 'Shipped', date: 'Jan 29, 09:00 AM', icon: Truck, active: true, done: false },
    { label: 'Delivered', date: 'Expected Jan 31', icon: CheckCircle2, active: false, done: false },
  ];

  if (selectedOrder) {
    return (
      <div className="space-y-6">
        <button 
          onClick={() => setSelectedOrder(null)}
          className="flex items-center gap-2 text-gray-500 hover:text-[#D67D3E] font-bold transition-colors mb-4"
        >
          <ArrowLeft size={20} /> Back to Orders
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-xl font-bold text-[#4A4A4A]">Order Details</h3>
                  <p className="text-sm text-gray-500">ID: {selectedOrder.id} • {selectedOrder.date}</p>
                </div>
                <Badge variant={selectedOrder.status === 'Delivered' ? 'success' : 'warning'}>{selectedOrder.status}</Badge>
              </div>

              {/* Order Tracking */}
              <div className="relative py-8">
                <div className="absolute left-[23px] top-12 bottom-12 w-0.5 bg-gray-100" />
                <div className="space-y-10">
                  {orderStatuses.map((step, i) => (
                    <div key={i} className="relative flex gap-6">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center relative z-10 ${step.done ? 'bg-[#D67D3E] text-white shadow-lg shadow-[#D67D3E]/30' : step.active ? 'bg-orange-50 border-2 border-[#D67D3E] text-[#D67D3E]' : 'bg-gray-50 border-2 border-gray-100 text-gray-400'}`}>
                        <step.icon size={20} />
                      </div>
                      <div>
                        <p className={`font-bold ${step.active ? 'text-[#4A4A4A]' : 'text-gray-400'}`}>{step.label}</p>
                        <p className="text-xs text-gray-500">{step.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            <Card className="!p-0 overflow-hidden">
              <div className="p-6 border-b border-gray-100">
                <h4 className="font-bold text-[#4A4A4A]">Ordered Items</h4>
              </div>
              <div className="divide-y divide-gray-50">
                {[1, 2].map((item) => (
                  <div key={item} className="p-6 flex items-center gap-4">
                    <div className="w-16 h-16 bg-gray-50 rounded-lg border border-gray-100 shrink-0 overflow-hidden">
                      <ImageWithFallback src="https://images.unsplash.com/photo-1718248648359-2a3a5fc579c8" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-[#4A4A4A]">Premium Copper Wire 2.5mm</p>
                      <p className="text-sm text-gray-500">SKU: CW-250-BR</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-[#4A4A4A]">₹4,500</p>
                      <p className="text-xs text-gray-500">Qty: 2</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-6 bg-gray-50 flex justify-end">
                <div className="w-full max-w-[200px] space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Subtotal</span>
                    <span className="font-semibold text-[#4A4A4A]">₹9,000</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Tax (GST 18%)</span>
                    <span className="font-semibold text-[#4A4A4A]">₹1,620</span>
                  </div>
                  <div className="flex justify-between text-lg font-black border-t border-gray-200 pt-2 mt-2">
                    <span className="text-[#4A4A4A]">Total</span>
                    <span className="text-[#D67D3E]">₹10,620</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <h4 className="font-bold text-[#4A4A4A] mb-4">Customer Info</h4>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-[#D67D3E] font-bold">RK</div>
                  <div>
                    <p className="text-sm font-bold text-[#4A4A4A]">{selectedOrder.customer}</p>
                    <p className="text-xs text-gray-500">Customer since 2024</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <p className="flex justify-between"><span className="text-gray-500">Email:</span> <span className="font-medium text-[#4A4A4A]">{selectedOrder.email}</span></p>
                  <p className="flex justify-between"><span className="text-gray-500">Phone:</span> <span className="font-medium text-[#4A4A4A]">{selectedOrder.phone}</span></p>
                </div>
                <Button fullWidth variant="outline" className="text-xs">Send Message</Button>
              </div>
            </Card>

            <Card>
              <h4 className="font-bold text-[#4A4A4A] mb-4">Shipping Address</h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                123 Industrial Area Phase II,<br />
                Near City Plaza, New Delhi,<br />
                Delhi - 110020, India
              </p>
            </Card>

            <Card className="bg-[#D67D3E] text-white">
              <h4 className="font-bold mb-2">Internal Note</h4>
              <p className="text-xs opacity-90 leading-relaxed mb-4 italic">
                "Wholesale pricing applied. Check packaging for fragile items."
              </p>
              <Button variant="outline" className="w-full bg-white/10 border-white/20 text-white hover:bg-white/20">Edit Note</Button>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#4A4A4A]">Order Management</h2>
          <p className="text-gray-500">Track status and manage wholesale fulfillment.</p>
        </div>
        <div className="flex bg-white rounded-lg border border-gray-100 p-1">
          {['All', 'Processing', 'Shipped', 'Delivered'].map(status => (
            <button key={status} className={`px-4 py-1.5 text-xs font-bold rounded-md transition-all ${status === 'All' ? 'bg-[#D67D3E] text-white' : 'text-gray-500 hover:text-[#D67D3E]'}`}>{status}</button>
          ))}
        </div>
      </div>

      <Card className="!p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Order ID</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Customer</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Items</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50 transition-colors group">
                  <td className="px-6 py-4">
                    <span className="font-mono font-bold text-[#D67D3E]">{order.id}</span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-bold text-[#4A4A4A]">{order.customer}</p>
                    <p className="text-[10px] text-gray-400">{order.email}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">{order.date}</td>
                  <td className="px-6 py-4 text-sm text-gray-600 font-medium">{order.items} items</td>
                  <td className="px-6 py-4 font-black text-[#4A4A4A]">{order.total}</td>
                  <td className="px-6 py-4">
                    <Badge 
                      variant={
                        order.status === 'Delivered' ? 'success' : 
                        order.status === 'Shipped' ? 'info' : 'warning'
                      }
                    >
                      {order.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Button 
                      onClick={() => setSelectedOrder(order)}
                      variant="outline" size="sm" className="px-3 py-1 text-xs opacity-0 group-hover:opacity-100"
                    >
                      Details
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

// --- USERS PAGE ---
export const UsersPage = () => {
  const users = [
    { id: 1, name: 'Suresh Raina', email: 'suresh@example.com', role: 'Admin', status: 'Active', avatar: 'https://images.unsplash.com/photo-1617386124435-9eb3935b1e11' },
    { id: 2, name: 'Priya Das', email: 'priya@shop.in', role: 'User', status: 'Active', avatar: 'https://images.unsplash.com/photo-1617386124435-9eb3935b1e11' },
    { id: 3, name: 'Rahul Khanna', email: 'rahul.k@gmail.com', role: 'User', status: 'Inactive', avatar: 'https://images.unsplash.com/photo-1617386124435-9eb3935b1e11' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#4A4A4A]">User Management</h2>
          <p className="text-gray-500">Manage {users.length} accounts and permissions.</p>
        </div>
        <Button><Plus size={20} /> Invite Staff</Button>
      </div>

      <Card className="!p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">User</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Role</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <ImageWithFallback src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm" />
                      <div>
                        <p className="text-sm font-bold text-[#4A4A4A]">{user.name}</p>
                        <p className="text-xs text-gray-400">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant={user.role === 'Admin' ? 'info' : 'neutral'}>{user.role}</Badge>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5">
                      <div className={`w-2 h-2 rounded-full ${user.status === 'Active' ? 'bg-green-500' : 'bg-gray-300'}`} />
                      <span className="text-sm text-gray-600">{user.status}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-[#D67D3E] text-sm font-bold hover:underline transition-colors">Manage Access</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

// --- PROFILE SETTINGS ---
export const ProfileSettings = ({ user }: { user: any }) => {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h2 className="text-3xl font-black text-[#4A4A4A]">Settings</h2>
        <p className="text-gray-500">Manage your administrative profile and preferences.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="space-y-4">
          <nav className="flex flex-col gap-1">
            {[
              { id: 'profile', label: 'My Profile', icon: User },
              { id: 'security', label: 'Security', icon: Shield },
              { id: 'notifications', label: 'Notifications', icon: Bell },
              { id: 'preferences', label: 'Preferences', icon: Settings },
            ].map(item => (
              <button 
                key={item.id}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${item.id === 'profile' ? 'bg-[#D67D3E] text-white shadow-lg shadow-[#D67D3E]/20' : 'text-gray-500 hover:bg-white hover:text-[#D67D3E]'}`}
              >
                <item.icon size={20} />
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="md:col-span-2 space-y-6">
          <Card>
            <div className="flex items-center gap-6 mb-8 pb-8 border-b border-gray-100">
              <div className="relative group">
                <ImageWithFallback src={user?.avatar} className="w-24 h-24 rounded-3xl object-cover border-4 border-white shadow-xl" />
                <button className="absolute -bottom-2 -right-2 p-2 bg-[#D67D3E] text-white rounded-xl shadow-lg hover:scale-110 transition-transform">
                  <Camera size={16} />
                </button>
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#4A4A4A]">{user?.name}</h3>
                <p className="text-gray-500 uppercase text-xs font-black tracking-widest">{user?.role}</p>
                <p className="text-xs text-gray-400 mt-1">ID: ST-ADM-2910</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <Input label="Full Name" defaultValue={user?.name} icon={User} />
              <Input label="Email Address" defaultValue="admin@sriramtraders.com" icon={Mail} />
              <Input label="Phone Number" defaultValue="+91 98765 43210" placeholder="+91 00000 00000" />
              <Input label="Business Title" defaultValue="Chief Administrator" />
            </div>

            <div className="mt-8 pt-8 border-t border-gray-100 flex justify-end gap-3">
              <Button variant="outline">Reset Changes</Button>
              <Button className="px-8"><Save size={18} /> Update Profile</Button>
            </div>
          </Card>

          <Card className="border-red-100">
            <h4 className="font-bold text-red-600 mb-2">Danger Zone</h4>
            <p className="text-sm text-gray-500 mb-4">Proceed with caution. These actions cannot be undone.</p>
            <Button variant="danger" className="bg-red-50 text-red-600 border border-red-100 hover:bg-red-600 hover:text-white shadow-none">Deactivate Admin Account</Button>
          </Card>
        </div>
      </div>
    </div>
  );
};
