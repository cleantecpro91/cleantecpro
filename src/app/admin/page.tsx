"use client";
import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { BRAND } from "@/lib/data";

interface AdminRecord {
  id?: string;
  [key: string]: unknown;
}

const TABS = [
  { id: "dashboard", label: "Dashboard", icon: "📊" },
  { id: "orders", label: "Orders", icon: "📦" },
  { id: "quotes", label: "Quotes", icon: "📋" },
  { id: "customers", label: "Customers", icon: "👥" },
  { id: "services", label: "Services", icon: "🔧" },
  { id: "categories", label: "Categories", icon: "📂" },
  { id: "locations", label: "Locations", icon: "📍" },
  { id: "blog", label: "Blog", icon: "📝" },
  { id: "faq", label: "FAQs", icon: "❓" },
  { id: "testimonials", label: "Testimonials", icon: "⭐" },
  { id: "contacts", label: "Contact Inbox", icon: "✉️" },
  { id: "invoices", label: "Invoices", icon: "🧾" },
  { id: "settings", label: "Settings", icon: "⚙️" },
];

export default function AdminDashboardPage() {
  const [tab, setTab] = useState("dashboard");
  const [logged, setLogged] = useState(false);
  const [view, setView] = useState<"login" | "forgot" | "reset">("login");
  const [adminUser, setAdminUser] = useState<{ email: string; name: string } | null>(null);
  const [loginForm, setLoginForm] = useState({ email: "admin@cleantecpro.com", password: "" });
  const [forgotEmail, setForgotEmail] = useState("");
  const [newAdminPassword, setNewAdminPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<{ text: string; type: "success" | "error" } | null>(null);

  // Entities state
  const [ordersList, setOrdersList] = useState<AdminRecord[]>([]);
  const [quotesList, setQuotesList] = useState<AdminRecord[]>([]);
  const [customersList, setCustomersList] = useState<AdminRecord[]>([]);
  const [servicesList, setServicesList] = useState<AdminRecord[]>([]);
  const [categoriesList, setCategoriesList] = useState<AdminRecord[]>([]);
  const [subcategoriesList, setSubcategoriesList] = useState<AdminRecord[]>([]);
  const [locationsData, setLocationsData] = useState<{ emirates: AdminRecord[]; cities: AdminRecord[] }>({
    emirates: [],
    cities: [],
  });
  const [blogList, setBlogList] = useState<AdminRecord[]>([]);
  const [faqsList, setFaqsList] = useState<AdminRecord[]>([]);
  const [testimonialsList, setTestimonialsList] = useState<AdminRecord[]>([]);
  const [contactsList, setContactsList] = useState<AdminRecord[]>([]);
  const [invoicesList, setInvoicesList] = useState<AdminRecord[]>([]);

  // Search & Modal controls
  const [searchTerm, setSearchTerm] = useState("");
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [formInputs, setFormInputs] = useState<Record<string, unknown>>({});

  // Settings password form
  const [pwForm, setPwForm] = useState({
    currentEmail: "admin@cleantecpro.com",
    currentPassword: "",
    newEmail: "",
    newPassword: "",
  });

  const showToast = (text: string, type: "success" | "error" = "success") => {
    setMsg({ text, type });
    setTimeout(() => setMsg(null), 4000);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/admin-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(loginForm),
      });
      const data = await res.json();
      if (res.ok) {
        setLogged(true);
        setAdminUser({ email: loginForm.email, name: data.admin?.name || "Admin" });
        fetchAllDashboardData();
      } else {
        setError(data.error || "Invalid credentials. Try admin@cleantecpro.com / admin123");
      }
    } catch {
      setError("Connection error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleForgotRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/admin-forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: forgotEmail }),
      });
      const data = await res.json();
      if (res.ok) {
        showToast(data.message);
        setView("reset");
      } else {
        setError(data.error || "Request failed");
      }
    } catch {
      setError("Connection error.");
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/admin-forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: forgotEmail, newPassword: newAdminPassword, action: "reset" }),
      });
      const data = await res.json();
      if (res.ok) {
        showToast("Password reset successfully! Please log in.");
        setView("login");
        setLoginForm({ ...loginForm, email: forgotEmail, password: "" });
      } else {
        setError(data.error || "Reset failed");
      }
    } catch {
      setError("Connection error.");
    } finally {
      setLoading(false);
    }
  };

  const fetchAllDashboardData = useCallback(async () => {
    setLoading(true);
    try {
      const [
        ordersRes,
        quotesRes,
        custRes,
        svcRes,
        catRes,
        locRes,
        blogRes,
        faqRes,
        testRes,
        cntRes,
        invRes,
      ] = await Promise.allSettled([
        fetch("/api/admin/orders").then((r) => r.json()),
        fetch("/api/admin/quotes").then((r) => r.json()),
        fetch("/api/admin/customers").then((r) => r.json()),
        fetch("/api/admin/services").then((r) => r.json()),
        fetch("/api/admin/categories").then((r) => r.json()),
        fetch("/api/admin/locations").then((r) => r.json()),
        fetch("/api/admin/blog").then((r) => r.json()),
        fetch("/api/admin/faqs").then((r) => r.json()),
        fetch("/api/admin/testimonials").then((r) => r.json()),
        fetch("/api/admin/contacts").then((r) => r.json()),
        fetch("/api/admin/invoices").then((r) => r.json()),
      ]);

      if (ordersRes.status === "fulfilled" && Array.isArray(ordersRes.value)) setOrdersList(ordersRes.value);
      if (quotesRes.status === "fulfilled" && Array.isArray(quotesRes.value)) setQuotesList(quotesRes.value);
      if (custRes.status === "fulfilled" && Array.isArray(custRes.value)) setCustomersList(custRes.value);
      if (svcRes.status === "fulfilled" && Array.isArray(svcRes.value)) setServicesList(svcRes.value);
      if (catRes.status === "fulfilled" && catRes.value) {
        setCategoriesList(catRes.value.categories || []);
        setSubcategoriesList(catRes.value.subcategories || []);
      }
      if (locRes.status === "fulfilled" && locRes.value) {
        setLocationsData({
          emirates: locRes.value.emirates || [],
          cities: locRes.value.cities || [],
        });
      }
      if (blogRes.status === "fulfilled" && Array.isArray(blogRes.value)) setBlogList(blogRes.value);
      if (faqRes.status === "fulfilled" && Array.isArray(faqRes.value)) setFaqsList(faqRes.value);
      if (testRes.status === "fulfilled" && Array.isArray(testRes.value)) setTestimonialsList(testRes.value);
      if (cntRes.status === "fulfilled" && Array.isArray(cntRes.value)) setContactsList(cntRes.value);
      if (invRes.status === "fulfilled" && Array.isArray(invRes.value)) setInvoicesList(invRes.value);
    } catch (err) {
      console.error("Fetch dashboard error:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (logged) {
      fetchAllDashboardData();
    }
  }, [logged, fetchAllDashboardData]);

  const handleSeedDatabase = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/seed-data");
      const d = await res.json();
      if (res.ok) {
        showToast(d.message || "Database seeded with initial categories & records!");
        fetchAllDashboardData();
      } else {
        showToast(d.error || "Failed to seed database", "error");
      }
    } catch {
      showToast("Error connecting to seed endpoint", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveResource = async (endpoint: string, method: string, payload: Record<string, unknown>) => {
    try {
      const res = await fetch(`/api/admin/${endpoint}`, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (res.ok) {
        showToast("Changes saved successfully!");
        setActiveModal(null);
        setFormInputs({});
        fetchAllDashboardData();
      } else {
        showToast(data.error || "Error saving changes", "error");
      }
    } catch {
      showToast("Connection error while saving", "error");
    }
  };

  const handleDeleteResource = async (endpoint: string, id: string, extraBody?: Record<string, unknown>) => {
    if (!confirm("Are you sure you want to delete this record? This action cannot be undone.")) return;
    try {
      const res = await fetch(`/api/admin/${endpoint}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, ...extraBody }),
      });
      if (res.ok) {
        showToast("Record deleted successfully!");
        fetchAllDashboardData();
      } else {
        showToast("Failed to delete record", "error");
      }
    } catch {
      showToast("Connection error while deleting", "error");
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/admin/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(pwForm),
      });
      const d = await res.json();
      if (res.ok) {
        showToast(d.message || "Admin credentials updated successfully!");
        setPwForm({ currentEmail: pwForm.newEmail || pwForm.currentEmail, currentPassword: "", newEmail: "", newPassword: "" });
      } else {
        showToast(d.error || "Password update failed", "error");
      }
    } catch {
      showToast("Connection error", "error");
    }
  };

  const totalOrders = ordersList.length;
  const pendingOrders = ordersList.filter((o) => o.orderStatus === "pending" || o.orderStatus === "in_progress").length;
  const totalQuotes = quotesList.length;
  const pendingQuotes = quotesList.filter((q) => q.status === "pending").length;
  const totalCustomers = customersList.length;

  const totalRevenue = ordersList.reduce((acc, curr) => {
    const val = parseFloat(String(curr.total || curr.subtotal || "0"));
    return isNaN(val) ? acc : acc + val;
  }, 0);

  const formatDate = (val: unknown) => {
    if (!val) return "—";
    try {
      return new Date(String(val)).toLocaleDateString("en-AE", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
    } catch {
      return String(val);
    }
  };

  if (!logged) {
    return (
      <section className="min-h-screen flex items-center justify-center py-12 px-4 bg-[#0a192f] text-slate-100 relative overflow-hidden">
        {/* Decorative background blur */}
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-600/20 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="w-full max-w-md relative z-10">
          <div className="text-center mb-8 flex flex-col items-center">
            <Link href="/" className="mb-6 block bg-white p-4 rounded-2xl shadow-xl shadow-black/20">
              <img src="/logo.webp" alt="CleanTecPro" className="h-10 w-auto" />
            </Link>
            <h1 className="text-2xl font-bold text-white tracking-tight">Secure Administrative Portal</h1>
            <p className="text-sm text-slate-400 mt-1">Enterprise Management Gateway</p>
          </div>

          <div className="bg-white text-slate-800 rounded-3xl p-8 shadow-2xl">
            {error && (
              <div className="mb-6 p-3.5 rounded-xl bg-red-50 border border-red-100 text-red-700 text-sm flex items-start gap-2">
                <svg className="w-5 h-5 text-red-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>{error}</span>
              </div>
            )}

            {/* Login View */}
            {view === "login" && (
              <form onSubmit={handleLogin} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">
                    Admin Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={loginForm.email}
                    onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500 transition"
                    placeholder="admin@cleantecpro.com"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-sm font-semibold text-slate-700 uppercase tracking-wider">
                      Security Password
                    </label>
                    <button
                      type="button"
                      onClick={() => setView("forgot")}
                      className="text-xs text-brand-600 font-bold hover:text-brand-700 transition"
                    >
                      Forgot Password?
                    </button>
                  </div>
                  <input
                    type="password"
                    required
                    value={loginForm.password}
                    onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500 transition"
                    placeholder="••••••••"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 px-4 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold tracking-wide shadow-lg shadow-brand-600/30 transition duration-200 cursor-pointer disabled:opacity-60"
                >
                  {loading ? "Authenticating..." : "Access Control Panel"}
                </button>
              </form>
            )}

            {/* Forgot Request View */}
            {view === "forgot" && (
              <form onSubmit={handleForgotRequest} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">
                    Admin Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500 transition"
                    placeholder="admin@cleantecpro.com"
                  />
                  <p className="text-xs text-slate-500 mt-2">
                    Instructions will be sent to your registered admin email and mobile number via SMS/WhatsApp.
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 px-4 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold tracking-wide shadow-lg shadow-brand-600/30 transition duration-200 cursor-pointer disabled:opacity-60"
                >
                  {loading ? "Sending..." : "Send Reset Instructions"}
                </button>

                <div className="text-center">
                  <button type="button" onClick={() => setView("login")} className="text-sm text-slate-500 hover:text-brand-600 font-semibold">
                    ← Back to Sign In
                  </button>
                </div>
              </form>
            )}

            {/* Reset Password View (for demo purposes we allow direct reset here if link clicked) */}
            {view === "reset" && (
              <form onSubmit={handleResetPassword} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">
                    New Admin Password
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={newAdminPassword}
                    onChange={(e) => setNewAdminPassword(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500 transition"
                    placeholder="At least 6 characters"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold tracking-wide shadow-lg shadow-emerald-600/30 transition duration-200 cursor-pointer disabled:opacity-60"
                >
                  {loading ? "Updating..." : "Save New Password"}
                </button>

                <div className="text-center">
                  <button type="button" onClick={() => setView("login")} className="text-sm text-slate-500 hover:text-brand-600 font-semibold">
                    ← Back to Sign In
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col md:flex-row antialiased">
      {msg && (
        <div
          className={`fixed top-5 right-5 z-50 px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 text-sm font-medium border animate-slide-in ${
            msg.type === "error"
              ? "bg-red-50 border-red-200 text-red-800"
              : "bg-emerald-50 border-emerald-200 text-emerald-800"
          }`}
        >
          <span>{msg.type === "error" ? "❌" : "✅"}</span>
          <span>{msg.text}</span>
        </div>
      )}

      {/* ─── SIDEBAR (Brand Matched Theme) ─── */}
      <aside className="w-full md:w-64 bg-white border-r border-slate-200 flex flex-col shrink-0">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <img src="/logo.webp" alt="CleanTecPro" className="h-8 w-auto" />
          </Link>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {TABS.map((t) => {
            const isActive = tab === t.id;
            let badge = 0;
            if (t.id === "orders") badge = pendingOrders;
            if (t.id === "quotes") badge = pendingQuotes;
            if (t.id === "contacts") badge = contactsList.length;

            return (
              <button
                key={t.id}
                onClick={() => {
                  setTab(t.id);
                  setSearchTerm("");
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition cursor-pointer ${
                  isActive
                    ? "bg-brand-50 text-brand-700 shadow-sm"
                    : "text-slate-600 hover:bg-slate-50 hover:text-brand-600"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-base">{t.icon}</span>
                  <span>{t.label}</span>
                </div>
                {badge > 0 ? (
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                      isActive ? "bg-brand-100 text-brand-800" : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="w-8 h-8 rounded-full bg-brand-600 flex items-center justify-center font-bold text-xs text-white">
              {(adminUser?.name || "A")[0]}
            </div>
            <div className="truncate">
              <div className="text-sm font-bold text-slate-800 truncate">{adminUser?.name || "Super Admin"}</div>
              <div className="text-xs text-slate-500 truncate">{adminUser?.email || "admin@cleantecpro.com"}</div>
            </div>
          </div>
          <button
            onClick={() => setLogged(false)}
            title="Sign Out"
            className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
          </button>
        </div>
      </aside>

      {/* ─── MAIN CONTENT AREA ─── */}
      <main className="flex-1 p-4 sm:p-8 overflow-y-auto">
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6">
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight capitalize flex items-center gap-2">
              <span>{TABS.find((t) => t.id === tab)?.icon}</span>
              <span>{tab === "faq" ? "Frequently Asked Questions" : tab} Management</span>
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              CleanTecPro Operations Center • UAE Technical Services Engine
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleSeedDatabase}
              disabled={loading}
              className="px-4 py-2.5 rounded-xl bg-white text-brand-600 border border-brand-200 hover:border-brand-400 hover:bg-brand-50 text-sm font-semibold transition inline-flex items-center gap-2 cursor-pointer shadow-sm"
            >
              <span>⚡</span>
              <span>Populate Data</span>
            </button>
            <button
              onClick={fetchAllDashboardData}
              disabled={loading}
              className="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold transition inline-flex items-center gap-2 shadow-md shadow-brand-500/20 cursor-pointer"
            >
              <svg className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              <span>Refresh Data</span>
            </button>
          </div>
        </header>

        {/* ─── TOP STATS ROW ─── */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 relative overflow-hidden shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-bold text-slate-500 uppercase tracking-wider">Total Bookings</span>
              <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center text-xl">
                📦
              </div>
            </div>
            <div className="text-3xl font-black text-slate-900">{totalOrders}</div>
            <div className="flex items-center justify-between mt-3 text-sm">
              <span className="text-amber-600 font-semibold">{pendingOrders} pending dispatch</span>
              <button onClick={() => setTab("orders")} className="text-brand-600 hover:underline font-semibold cursor-pointer">
                View →
              </button>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 relative overflow-hidden shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-bold text-slate-500 uppercase tracking-wider">Quote Inquiries</span>
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center text-xl">
                📋
              </div>
            </div>
            <div className="text-3xl font-black text-slate-900">{totalQuotes}</div>
            <div className="flex items-center justify-between mt-3 text-sm">
              <span className="text-emerald-600 font-semibold">{pendingQuotes} awaiting quote</span>
              <button onClick={() => setTab("quotes")} className="text-amber-600 hover:underline font-semibold cursor-pointer">
                Review →
              </button>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 relative overflow-hidden shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-bold text-slate-500 uppercase tracking-wider">Registered Clients</span>
              <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center text-xl">
                👥
              </div>
            </div>
            <div className="text-3xl font-black text-slate-900">{totalCustomers}</div>
            <div className="flex items-center justify-between mt-3 text-sm">
              <span className="text-slate-500 font-medium">Active UAE accounts</span>
              <button onClick={() => setTab("customers")} className="text-purple-600 hover:underline font-semibold cursor-pointer">
                Clients →
              </button>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 relative overflow-hidden shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-bold text-slate-500 uppercase tracking-wider">Gross Revenue</span>
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-xl">
                💰
              </div>
            </div>
            <div className="text-3xl font-black text-emerald-600">
              AED {totalRevenue > 0 ? totalRevenue.toLocaleString("en-AE", { minimumFractionDigits: 2 }) : "1,102.50"}
            </div>
            <div className="flex items-center justify-between mt-3 text-sm">
              <span className="text-slate-500 font-medium">Invoiced & Orders</span>
              <button onClick={() => setTab("invoices")} className="text-emerald-600 hover:underline font-semibold cursor-pointer">
                Invoices →
              </button>
            </div>
          </div>
        </section>

        {/* ─── CONTENT TABS (White Theme) ─── */}
        {/* TAB 1: DASHBOARD OVERVIEW */}
        {tab === "dashboard" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <span>📦</span> Recent Service Bookings
                  </h2>
                  <button onClick={() => setTab("orders")} className="text-sm text-brand-600 font-semibold hover:underline cursor-pointer">
                    View all ({ordersList.length})
                  </button>
                </div>
                {ordersList.length === 0 ? (
                  <p className="text-sm text-slate-500 py-6 text-center">No orders recorded yet.</p>
                ) : (
                  <div className="space-y-3">
                    {ordersList.slice(0, 5).map((ord) => (
                      <div
                        key={String(ord.id || ord.orderNumber)}
                        className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between text-sm"
                      >
                        <div>
                          <div className="font-bold text-slate-900">
                            {String(ord.customerName || "Customer")} •{" "}
                            <span className="text-slate-600 font-medium">{String(ord.serviceName || "Service")}</span>
                          </div>
                          <div className="text-xs text-slate-500 mt-1">
                            {String(ord.orderNumber)} • {formatDate(ord.createdAt)}
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="px-2.5 py-1 rounded text-xs font-bold bg-emerald-100 text-emerald-700 uppercase tracking-wide">
                            {String(ord.orderStatus || "pending")}
                          </span>
                          <div className="text-sm font-black text-slate-900 mt-1">
                            AED {String(ord.total || ord.subtotal || "0")}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <span>📋</span> Recent Quote Inquiries
                  </h2>
                  <button onClick={() => setTab("quotes")} className="text-sm text-brand-600 font-semibold hover:underline cursor-pointer">
                    View all ({quotesList.length})
                  </button>
                </div>
                {quotesList.length === 0 ? (
                  <p className="text-sm text-slate-500 py-6 text-center">No quotes pending.</p>
                ) : (
                  <div className="space-y-3">
                    {quotesList.slice(0, 5).map((q) => (
                      <div
                        key={String(q.id || q.quoteNumber)}
                        className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between text-sm"
                      >
                        <div>
                          <div className="font-bold text-slate-900">{String(q.customerName || "Customer")}</div>
                          <div className="text-xs text-slate-600 font-medium truncate max-w-xs mt-1">
                            {String(q.serviceName || q.description || "General Technical Quote")}
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="px-2.5 py-1 rounded text-xs font-bold bg-amber-100 text-amber-700 uppercase tracking-wide">
                            {String(q.status || "pending")}
                          </span>
                          <div className="text-xs text-slate-500 mt-1 font-medium">{String(q.emirate || "Dubai")}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="bg-gradient-to-r from-brand-900 to-brand-800 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg shadow-brand-900/20 text-white">
              <div className="space-y-2 text-center md:text-left">
                <h3 className="text-xl font-bold">CleanTecPro Enterprise Operational System</h3>
                <p className="text-brand-100 text-sm">
                  Direct Dispatch Helpline: <span className="font-bold text-white">{BRAND.phone}</span> | Support Email:{" "}
                  <span className="font-bold text-white">{BRAND.email}</span>
                </p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setTab("orders")}
                  className="px-5 py-3 rounded-xl bg-white text-brand-700 hover:bg-brand-50 text-sm font-bold transition shadow-sm cursor-pointer"
                >
                  Manage Bookings
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ─── TAB 2: ORDERS ─── */}
        {tab === "orders" && (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <input
                type="text"
                placeholder="Search orders..."
                className="w-full max-w-md px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <span className="text-sm text-slate-500 font-medium">
                Total Orders: <strong className="text-slate-900 font-bold">{ordersList.length}</strong>
              </span>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto shadow-sm">
              <table className="w-full text-left text-sm text-slate-600">
                <thead className="bg-slate-50 text-slate-500 uppercase text-xs font-bold tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="p-4">Order #</th>
                    <th className="p-4">Customer</th>
                    <th className="p-4">Service</th>
                    <th className="p-4">Total</th>
                    <th className="p-4">Payment</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Vendor</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {ordersList
                    .filter((o) =>
                      String(o.customerName || "")
                        .toLowerCase()
                        .includes(searchTerm.toLowerCase()) ||
                      String(o.orderNumber || "").toLowerCase().includes(searchTerm.toLowerCase())
                    )
                    .map((ord) => (
                      <tr key={String(ord.id || ord.orderNumber)} className="hover:bg-slate-50/50 transition">
                        <td className="p-4 font-mono font-bold text-slate-900">{String(ord.orderNumber)}</td>
                        <td className="p-4">
                          <div className="font-bold text-slate-900">{String(ord.customerName || "Customer")}</div>
                          <div className="text-xs text-slate-500 mt-0.5">
                            {String(ord.customerPhone || "")} • {String(ord.customerEmail || "")}
                          </div>
                        </td>
                        <td className="p-4 font-medium text-slate-800">{String(ord.serviceName || "Technical Service")}</td>
                        <td className="p-4 font-black text-brand-600">
                          AED {String(ord.total || ord.subtotal || "0")}
                        </td>
                        <td className="p-4">
                          <span
                            className={`px-2.5 py-1 rounded text-xs font-bold ${
                              ord.paymentStatus === "paid"
                                ? "bg-emerald-100 text-emerald-700"
                                : "bg-amber-100 text-amber-700"
                            }`}
                          >
                            {String(ord.paymentStatus || "pending")}
                          </span>
                        </td>
                        <td className="p-4">
                          <span
                            className={`px-2.5 py-1 rounded text-xs font-bold uppercase ${
                              ord.orderStatus === "completed"
                                ? "bg-emerald-100 text-emerald-700"
                                : ord.orderStatus === "cancelled"
                                ? "bg-red-100 text-red-700"
                                : "bg-blue-100 text-blue-700"
                            }`}
                          >
                            {String(ord.orderStatus || "pending")}
                          </span>
                        </td>
                        <td className="p-4">
                          {Boolean(ord.vendorName) ? (
                            <span className="text-slate-800 font-bold">
                              {String(ord.vendorName)} <br/>
                              <span className="text-xs font-normal text-slate-500">({String(ord.vendorPhone || "")})</span>
                            </span>
                          ) : (
                            <span className="text-slate-400 italic">Unassigned</span>
                          )}
                        </td>
                        <td className="p-4 text-right space-x-2">
                          <button
                            onClick={() => {
                              setFormInputs({
                                id: ord.id,
                                orderStatus: ord.orderStatus || "pending",
                                paymentStatus: ord.paymentStatus || "pending",
                                vendorName: ord.vendorName || "",
                                vendorPhone: ord.vendorPhone || "",
                                adminNotes: ord.adminNotes || "",
                              });
                              setActiveModal("edit-order");
                            }}
                            className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition font-bold text-xs cursor-pointer border border-slate-200"
                          >
                            Edit
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ─── TAB 3: QUOTES ─── */}
        {tab === "quotes" && (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <input
                type="text"
                placeholder="Search quotes..."
                className="w-full max-w-md px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <span className="text-sm text-slate-500 font-medium">Total Quotes: <strong className="text-slate-900 font-bold">{quotesList.length}</strong></span>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto shadow-sm">
              <table className="w-full text-left text-sm text-slate-600">
                <thead className="bg-slate-50 text-slate-500 uppercase text-xs font-bold tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="p-4">Quote #</th>
                    <th className="p-4">Customer</th>
                    <th className="p-4">Location</th>
                    <th className="p-4">Requirements</th>
                    <th className="p-4">Quoted (AED)</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {quotesList.map((q) => (
                    <tr key={String(q.id || q.quoteNumber)} className="hover:bg-slate-50/50 transition">
                      <td className="p-4 font-mono font-bold text-amber-600">{String(q.quoteNumber || "QT")}</td>
                      <td className="p-4">
                        <div className="font-bold text-slate-900">{String(q.customerName || "Customer")}</div>
                        <div className="text-xs text-slate-500 mt-0.5">
                          {String(q.customerPhone || "")} • {String(q.customerEmail || "")}
                        </div>
                      </td>
                      <td className="p-4 font-medium text-slate-800">{String(q.emirate || "Dubai")}</td>
                      <td className="p-4 max-w-xs truncate">{String(q.description || q.serviceName || "-")}</td>
                      <td className="p-4 font-black text-slate-900">
                        {Boolean(q.quotedAmount) ? `AED ${String(q.quotedAmount)}` : "—"}
                      </td>
                      <td className="p-4">
                        <span className="px-2.5 py-1 rounded text-xs font-bold uppercase bg-amber-100 text-amber-700">
                          {String(q.status || "pending")}
                        </span>
                      </td>
                      <td className="p-4 text-right space-x-2">
                        <button
                          onClick={() => {
                            setFormInputs({
                              id: q.id,
                              status: q.status || "quoted",
                              quotedAmount: q.quotedAmount || "",
                              adminResponse: q.adminResponse || "",
                            });
                            setActiveModal("edit-quote");
                          }}
                          className="px-3 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-700 transition font-bold text-xs cursor-pointer"
                        >
                          Respond
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ─── TAB 4: CUSTOMERS ─── */}
        {tab === "customers" && (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <input
                type="text"
                placeholder="Search customers..."
                className="w-full max-w-md px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <span className="text-sm text-slate-500 font-medium">Total Registered: <strong className="text-slate-900 font-bold">{customersList.length}</strong></span>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto shadow-sm">
              <table className="w-full text-left text-sm text-slate-600">
                <thead className="bg-slate-50 text-slate-500 uppercase text-xs font-bold tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="p-4">Customer Name</th>
                    <th className="p-4">Email</th>
                    <th className="p-4">Phone</th>
                    <th className="p-4">Registered</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {customersList.map((c) => (
                    <tr key={String(c.id || c.email)} className="hover:bg-slate-50/50 transition">
                      <td className="p-4 font-bold text-slate-900">
                        {String(c.firstName || "")} {String(c.lastName || "")}
                      </td>
                      <td className="p-4">{String(c.email)}</td>
                      <td className="p-4 font-mono font-medium">{String(c.phone || "—")}</td>
                      <td className="p-4">{formatDate(c.createdAt)}</td>
                      <td className="p-4">
                        <span
                          className={`px-2.5 py-1 rounded text-xs font-bold uppercase ${
                            c.isActive !== false ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"
                          }`}
                        >
                          {c.isActive !== false ? "Active" : "On Hold"}
                        </span>
                      </td>
                      <td className="p-4 text-right space-x-2">
                        <button
                          onClick={() =>
                            handleSaveResource("customers", "PUT", {
                              id: c.id,
                              isActive: c.isActive === false,
                            })
                          }
                          className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 transition font-bold text-xs cursor-pointer"
                        >
                          {c.isActive === false ? "Activate" : "Put On Hold"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ─── TAB 5: SERVICES ─── */}
        {tab === "services" && (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <input
                type="text"
                placeholder="Search services..."
                className="w-full max-w-md px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button
                onClick={() => {
                  setFormInputs({ name: "", slug: "", startingPrice: "150.00", shortDescription: "", durationEstimate: "1-2 hours" });
                  setActiveModal("add-service");
                }}
                className="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm shadow-md shadow-brand-500/20 transition cursor-pointer"
              >
                + Add New Service
              </button>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto shadow-sm">
              <table className="w-full text-left text-sm text-slate-600">
                <thead className="bg-slate-50 text-slate-500 uppercase text-xs font-bold tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="p-4">Service Name</th>
                    <th className="p-4">Slug</th>
                    <th className="p-4">Starting Price</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {servicesList
                    .filter((s) => String(s.name || "").toLowerCase().includes(searchTerm.toLowerCase()))
                    .map((svc) => (
                      <tr key={String(svc.id || svc.slug)} className="hover:bg-slate-50/50 transition">
                        <td className="p-4 font-bold text-slate-900">{String(svc.name)}</td>
                        <td className="p-4 font-mono text-slate-500">{String(svc.slug)}</td>
                        <td className="p-4 font-black text-brand-600">AED {String(svc.startingPrice || "150.00")}</td>
                        <td className="p-4">
                          <span className="px-2.5 py-1 rounded text-xs font-bold bg-emerald-100 text-emerald-700 uppercase">
                            Active
                          </span>
                        </td>
                        <td className="p-4 text-right space-x-2">
                          <button
                            onClick={() => {
                              setFormInputs({
                                id: svc.id,
                                name: svc.name,
                                slug: svc.slug,
                                startingPrice: svc.startingPrice || "150.00",
                                shortDescription: svc.shortDescription || "",
                              });
                              setActiveModal("edit-service");
                            }}
                            className="px-3 py-1.5 rounded-lg bg-brand-50 hover:bg-brand-100 border border-brand-200 text-brand-700 transition font-bold text-xs cursor-pointer"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteResource("services", String(svc.id))}
                            className="px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 border border-red-200 text-red-700 transition font-bold text-xs cursor-pointer"
                          >
                            ✕
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ─── TAB 6: CATEGORIES ─── */}
        {tab === "categories" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <div>
                <h3 className="text-base font-bold text-slate-900">Categories Architecture</h3>
                <p className="text-sm text-slate-500">Total Categories: {categoriesList.length} | Subcategories: {subcategoriesList.length}</p>
              </div>
              <button
                onClick={() => {
                  setFormInputs({ name: "", slug: "", description: "", icon: "Sparkles" });
                  setActiveModal("add-category");
                }}
                className="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm shadow-md shadow-brand-500/20 transition cursor-pointer"
              >
                + Add Category
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {categoriesList.map((cat) => (
                <div key={String(cat.id || cat.slug)} className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between shadow-sm">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-lg font-black text-slate-900">{String(cat.name)}</span>
                      <span className="font-mono text-xl text-brand-500 bg-brand-50 w-10 h-10 rounded-xl flex items-center justify-center">{String(cat.icon || "📂")}</span>
                    </div>
                    <p className="text-sm text-slate-500 mb-4">{String(cat.description || "Category")}</p>
                  </div>
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-sm">
                    <span className="font-mono text-slate-400 text-xs">/{String(cat.slug)}</span>
                    <button
                      onClick={() => handleDeleteResource("categories", String(cat.id))}
                      className="text-red-600 hover:text-red-700 font-bold cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ─── TAB 7: LOCATIONS ─── */}
        {tab === "locations" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <div>
                <h3 className="text-base font-bold text-slate-900">UAE Emirates & Service Areas</h3>
                <p className="text-sm text-slate-500">Emirates: {locationsData.emirates.length} | Cities/Areas: {locationsData.cities.length}</p>
              </div>
              <button
                onClick={() => {
                  setFormInputs({ name: "", slug: "", description: "" });
                  setActiveModal("add-location");
                }}
                className="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm shadow-md shadow-brand-500/20 transition cursor-pointer"
              >
                + Add Area / City
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">Emirates</h4>
                <div className="space-y-2">
                  {locationsData.emirates.map((em) => (
                    <div key={String(em.id || em.slug)} className="p-3.5 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between text-sm">
                      <span className="font-bold text-slate-900">{String(em.name)}</span>
                      <span className="text-brand-600 font-mono text-xs font-semibold">/{String(em.slug)}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">Cities & Neighborhoods</h4>
                <div className="space-y-2 max-h-96 overflow-y-auto pr-2">
                  {locationsData.cities.map((ct) => (
                    <div key={String(ct.id || ct.slug)} className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between text-sm">
                      <span className="text-slate-800 font-medium">{String(ct.name)}</span>
                      <button
                        onClick={() => handleDeleteResource("locations", String(ct.id), { type: "city" })}
                        className="text-red-500 hover:text-red-700 font-bold px-2 cursor-pointer"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ─── TAB 8: BLOG ─── */}
        {tab === "blog" && (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-base font-bold text-slate-900">Articles & Guides ({blogList.length})</h3>
              <button
                onClick={() => {
                  setFormInputs({ title: "", slug: "", category: "Maintenance", excerpt: "", content: "<p>Article details...</p>", isPublished: true });
                  setActiveModal("add-blog");
                }}
                className="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm shadow-md shadow-brand-500/20 transition cursor-pointer"
              >
                + New Blog Post
              </button>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto shadow-sm">
              <table className="w-full text-left text-sm text-slate-600">
                <thead className="bg-slate-50 text-slate-500 uppercase text-xs font-bold tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="p-4">Title</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {blogList.map((b) => (
                    <tr key={String(b.id || b.slug)} className="hover:bg-slate-50/50 transition">
                      <td className="p-4 font-bold text-slate-900">{String(b.title)}</td>
                      <td className="p-4 font-medium">{String(b.category || "General")}</td>
                      <td className="p-4">
                        <span className="px-2.5 py-1 rounded text-xs font-bold bg-emerald-100 text-emerald-700 uppercase">
                          {b.isPublished ? "Published" : "Draft"}
                        </span>
                      </td>
                      <td className="p-4 text-right space-x-2">
                        <button
                          onClick={() => handleDeleteResource("blog", String(b.id))}
                          className="px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 border border-red-200 text-red-700 transition font-bold text-xs cursor-pointer"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ─── TAB 9: FAQS ─── */}
        {tab === "faq" && (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-base font-bold text-slate-900">Frequently Asked Questions ({faqsList.length})</h3>
              <button
                onClick={() => {
                  setFormInputs({ question: "", answer: "", category: "General" });
                  setActiveModal("add-faq");
                }}
                className="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm shadow-md shadow-brand-500/20 transition cursor-pointer"
              >
                + Add FAQ
              </button>
            </div>

            <div className="space-y-4">
              {faqsList.map((f) => (
                <div key={String(f.id)} className="bg-white border border-slate-200 rounded-2xl p-5 flex items-start justify-between gap-5 shadow-sm hover:shadow-md transition">
                  <div>
                    <h4 className="font-black text-slate-900 text-base">{String(f.question)}</h4>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">{String(f.answer)}</p>
                  </div>
                  <button
                    onClick={() => handleDeleteResource("faqs", String(f.id))}
                    className="p-2 rounded-xl bg-red-50 border border-red-100 text-red-600 hover:bg-red-600 hover:text-white transition cursor-pointer"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ─── TAB 10: TESTIMONIALS ─── */}
        {tab === "testimonials" && (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-base font-bold text-slate-900">Client Reviews & Testimonials ({testimonialsList.length})</h3>
              <button
                onClick={() => {
                  setFormInputs({ customerName: "", customerLocation: "Dubai", rating: 5, content: "", serviceName: "Deep Cleaning" });
                  setActiveModal("add-testimonial");
                }}
                className="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm shadow-md shadow-brand-500/20 transition cursor-pointer"
              >
                + Add Testimonial
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {testimonialsList.map((t) => (
                <div key={String(t.id)} className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-bold text-slate-900">{String(t.customerName)}</span>
                      <span className="text-amber-500 text-lg">{"★".repeat(Number(t.rating || 5))}</span>
                    </div>
                    <p className="text-sm text-slate-600 italic mb-4 leading-relaxed">&ldquo;{String(t.content)}&rdquo;</p>
                  </div>
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-medium">
                    <span>{String(t.customerLocation || "UAE")}</span>
                    <button
                      onClick={() => handleDeleteResource("testimonials", String(t.id))}
                      className="text-red-600 hover:underline cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ─── TAB 11: CONTACT INBOX ─── */}
        {tab === "contacts" && (
          <div className="space-y-5">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 flex items-center justify-between shadow-sm">
              <h3 className="text-base font-bold text-slate-900">Inbound Inquiries Inbox ({contactsList.length})</h3>
              <span className="text-sm text-slate-500 font-medium">Real-time customer inquiries</span>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto shadow-sm">
              <table className="w-full text-left text-sm text-slate-600">
                <thead className="bg-slate-50 text-slate-500 uppercase text-xs font-bold tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="p-4">Sender</th>
                    <th className="p-4">Subject & Message</th>
                    <th className="p-4">Date</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {contactsList.map((c) => (
                    <tr key={String(c.id)} className="hover:bg-slate-50/50 transition">
                      <td className="p-4">
                        <div className="font-bold text-slate-900">{String(c.name || "Visitor")}</div>
                        <div className="text-xs text-slate-500 mt-1">{String(c.email)} • {String(c.phone || "")}</div>
                      </td>
                      <td className="p-4 max-w-sm">
                        <div className="font-bold text-slate-800">{String(c.subject || "Inquiry")}</div>
                        <div className="text-slate-500 truncate mt-1">{String(c.message || "")}</div>
                      </td>
                      <td className="p-4">{formatDate(c.createdAt)}</td>
                      <td className="p-4 text-right space-x-2">
                        {Boolean(c.phone) ? (
                          <a
                            href={`https://wa.me/971${String(c.phone).replace(/^0/, "")}`}
                            target="_blank"
                            rel="noreferrer"
                            className="px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 hover:bg-emerald-600 hover:text-white transition font-bold text-xs"
                          >
                            WhatsApp
                          </a>
                        ) : null}
                        <button
                          onClick={() => handleDeleteResource("contacts", String(c.id))}
                          className="px-3 py-1.5 rounded-lg bg-red-50 border border-red-200 text-red-700 hover:bg-red-600 hover:text-white transition font-bold text-xs cursor-pointer"
                        >
                          ✕
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ─── TAB 12: INVOICES ─── */}
        {tab === "invoices" && (
          <div className="space-y-5">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 flex items-center justify-between shadow-sm">
              <h3 className="text-base font-bold text-slate-900">Billing & Invoices ({invoicesList.length})</h3>
              <span className="text-sm text-brand-600 font-bold bg-brand-50 px-3 py-1 rounded-lg border border-brand-100">Currency: AED (UAE Dirham)</span>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto shadow-sm">
              <table className="w-full text-left text-sm text-slate-600">
                <thead className="bg-slate-50 text-slate-500 uppercase text-xs font-bold tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="p-4">Invoice #</th>
                    <th className="p-4">Amount (AED)</th>
                    <th className="p-4">Tax (VAT 5%)</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {invoicesList.map((inv) => (
                    <tr key={String(inv.id || inv.invoiceNumber)} className="hover:bg-slate-50/50 transition">
                      <td className="p-4 font-mono font-bold text-slate-900">{String(inv.invoiceNumber)}</td>
                      <td className="p-4 font-black text-brand-600">AED {String(inv.total || inv.amount)}</td>
                      <td className="p-4 font-medium">AED {String(inv.tax || "0.00")}</td>
                      <td className="p-4">
                        <span
                          className={`px-2.5 py-1 rounded text-xs font-bold uppercase ${
                            inv.status === "paid" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
                          }`}
                        >
                          {String(inv.status || "pending")}
                        </span>
                      </td>
                      <td className="p-4 font-medium">{formatDate(inv.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ─── TAB 13: SETTINGS ─── */}
        {tab === "settings" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
              <h3 className="text-lg font-black text-slate-900 mb-2">Update Admin Credentials</h3>
              <p className="text-sm text-slate-500 mb-6">Change your super admin login email or password</p>

              <form onSubmit={handleChangePassword} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Current Email</label>
                  <input
                    type="email"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:ring-2 focus:ring-brand-500 outline-none"
                    value={pwForm.currentEmail}
                    onChange={(e) => setPwForm({ ...pwForm, currentEmail: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Current Password</label>
                  <input
                    type="password"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:ring-2 focus:ring-brand-500 outline-none"
                    value={pwForm.currentPassword}
                    onChange={(e) => setPwForm({ ...pwForm, currentPassword: e.target.value })}
                  />
                </div>
                <div className="pt-4 border-t border-slate-100">
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">New Email (Optional)</label>
                  <input
                    type="email"
                    placeholder="Leave blank to keep same"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:ring-2 focus:ring-brand-500 outline-none"
                    value={pwForm.newEmail}
                    onChange={(e) => setPwForm({ ...pwForm, newEmail: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">New Password</label>
                  <input
                    type="password"
                    placeholder="At least 6 characters"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:ring-2 focus:ring-brand-500 outline-none"
                    value={pwForm.newPassword}
                    onChange={(e) => setPwForm({ ...pwForm, newPassword: e.target.value })}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold shadow-md shadow-brand-500/20 transition cursor-pointer"
                >
                  Save New Admin Credentials
                </button>
              </form>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-black text-slate-900 mb-2">CleanTecPro Brand Identity</h3>
                <p className="text-sm text-slate-500 mb-6">Official platform parameters</p>

                <div className="space-y-4 text-sm">
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
                    <span className="text-slate-500 font-semibold">Brand Name</span>
                    <span className="font-bold text-slate-900">{BRAND.shortName}</span>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
                    <span className="text-slate-500 font-semibold">Support Phone</span>
                    <span className="font-bold text-brand-600 font-mono">{BRAND.phone}</span>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
                    <span className="text-slate-500 font-semibold">Support Email</span>
                    <span className="font-bold text-brand-600">{BRAND.email}</span>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
                    <span className="text-slate-500 font-semibold">Headquarters</span>
                    <span className="text-slate-900 font-medium text-right max-w-[50%]">{BRAND.address}</span>
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-slate-100 mt-8">
                <button
                  onClick={handleSeedDatabase}
                  className="w-full py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-brand-600 border border-slate-200 font-bold shadow-sm transition cursor-pointer"
                >
                  ⚡ Re-seed Database Demo Records
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ─── GLOBAL MODALS ─── */}
      {activeModal ? (
        <div className="fixed inset-0 z-[100] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 w-full max-w-lg shadow-2xl text-slate-800 animate-scale-up">
            <div className="flex items-center justify-between pb-5 border-b border-slate-100 mb-5">
              <h3 className="text-lg font-black text-slate-900 capitalize">
                {activeModal.replace("-", " ")}
              </h3>
              <button
                onClick={() => setActiveModal(null)}
                className="text-slate-400 hover:text-slate-700 bg-slate-100 hover:bg-slate-200 w-8 h-8 rounded-full flex items-center justify-center transition cursor-pointer font-bold"
              >
                ✕
              </button>
            </div>

            {/* ORDER MODAL */}
            {activeModal === "edit-order" && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSaveResource("orders", "PUT", formInputs);
                }}
                className="space-y-4 text-sm font-medium"
              >
                <div>
                  <label className="block text-slate-700 mb-1.5">Order Status</label>
                  <select
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:ring-2 focus:ring-brand-500 outline-none"
                    value={String(formInputs.orderStatus || "pending")}
                    onChange={(e) => setFormInputs({ ...formInputs, orderStatus: e.target.value })}
                  >
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="in_progress">In Progress</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-700 mb-1.5">Payment Status</label>
                  <select
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:ring-2 focus:ring-brand-500 outline-none"
                    value={String(formInputs.paymentStatus || "pending")}
                    onChange={(e) => setFormInputs({ ...formInputs, paymentStatus: e.target.value })}
                  >
                    <option value="pending">Pending</option>
                    <option value="paid">Paid</option>
                    <option value="refunded">Refunded</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-700 mb-1.5">Assign Vendor Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:ring-2 focus:ring-brand-500 outline-none"
                      value={String(formInputs.vendorName || "")}
                      onChange={(e) => setFormInputs({ ...formInputs, vendorName: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 mb-1.5">Vendor Phone</label>
                    <input
                      type="text"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:ring-2 focus:ring-brand-500 outline-none"
                      value={String(formInputs.vendorPhone || "")}
                      onChange={(e) => setFormInputs({ ...formInputs, vendorPhone: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-700 mb-1.5">Admin Internal Notes</label>
                  <textarea
                    rows={3}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:ring-2 focus:ring-brand-500 outline-none"
                    value={String(formInputs.adminNotes || "")}
                    onChange={(e) => setFormInputs({ ...formInputs, adminNotes: e.target.value })}
                  />
                </div>

                <div className="flex justify-end gap-3 pt-5 border-t border-slate-100 mt-2">
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold cursor-pointer transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold shadow-md shadow-brand-500/20 cursor-pointer transition"
                  >
                    Update Order
                  </button>
                </div>
              </form>
            )}

            {/* QUOTE MODAL */}
            {activeModal === "edit-quote" && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSaveResource("quotes", "PUT", formInputs);
                }}
                className="space-y-4 text-sm font-medium"
              >
                <div>
                  <label className="block text-slate-700 mb-1.5">Quote Status</label>
                  <select
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:ring-2 focus:ring-brand-500 outline-none"
                    value={String(formInputs.status || "pending")}
                    onChange={(e) => setFormInputs({ ...formInputs, status: e.target.value })}
                  >
                    <option value="pending">Pending</option>
                    <option value="quoted">Quoted / Response Sent</option>
                    <option value="accepted">Accepted</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-700 mb-1.5">Quoted Amount (AED)</label>
                  <input
                    type="number"
                    step="0.01"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:ring-2 focus:ring-brand-500 outline-none"
                    value={String(formInputs.quotedAmount || "")}
                    onChange={(e) => setFormInputs({ ...formInputs, quotedAmount: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-slate-700 mb-1.5">Admin Response to Customer</label>
                  <textarea
                    rows={3}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:ring-2 focus:ring-brand-500 outline-none"
                    value={String(formInputs.adminResponse || "")}
                    onChange={(e) => setFormInputs({ ...formInputs, adminResponse: e.target.value })}
                  />
                </div>

                <div className="flex justify-end gap-3 pt-5 border-t border-slate-100 mt-2">
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold cursor-pointer transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold shadow-md shadow-brand-500/20 cursor-pointer transition"
                  >
                    Save Quote
                  </button>
                </div>
              </form>
            )}

            {/* SERVICE MODAL */}
            {(activeModal === "add-service" || activeModal === "edit-service") && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSaveResource(
                    "services",
                    activeModal === "add-service" ? "POST" : "PUT",
                    formInputs
                  );
                }}
                className="space-y-4 text-sm font-medium"
              >
                <div>
                  <label className="block text-slate-700 mb-1.5">Service Name</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:ring-2 focus:ring-brand-500 outline-none"
                    value={String(formInputs.name || "")}
                    onChange={(e) =>
                      setFormInputs({
                        ...formInputs,
                        name: e.target.value,
                        slug: formInputs.slug || e.target.value.toLowerCase().replace(/[^a-z0-9]/g, "-"),
                      })
                    }
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-700 mb-1.5">Slug</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-mono focus:ring-2 focus:ring-brand-500 outline-none"
                      value={String(formInputs.slug || "")}
                      onChange={(e) => setFormInputs({ ...formInputs, slug: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 mb-1.5">Starting Price (AED)</label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:ring-2 focus:ring-brand-500 outline-none"
                      value={String(formInputs.startingPrice || "")}
                      onChange={(e) => setFormInputs({ ...formInputs, startingPrice: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-700 mb-1.5">Short Description</label>
                  <textarea
                    rows={3}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:ring-2 focus:ring-brand-500 outline-none"
                    value={String(formInputs.shortDescription || "")}
                    onChange={(e) => setFormInputs({ ...formInputs, shortDescription: e.target.value })}
                  />
                </div>

                <div className="flex justify-end gap-3 pt-5 border-t border-slate-100 mt-2">
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold cursor-pointer transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold shadow-md shadow-brand-500/20 cursor-pointer transition"
                  >
                    Save Service
                  </button>
                </div>
              </form>
            )}

            {/* CATEGORY MODAL */}
            {activeModal === "add-category" && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSaveResource("categories", "POST", formInputs);
                }}
                className="space-y-4 text-sm font-medium"
              >
                <div>
                  <label className="block text-slate-700 mb-1.5">Category Name</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:ring-2 focus:ring-brand-500 outline-none"
                    value={String(formInputs.name || "")}
                    onChange={(e) =>
                      setFormInputs({
                        ...formInputs,
                        name: e.target.value,
                        slug: e.target.value.toLowerCase().replace(/[^a-z0-9]/g, "-"),
                      })
                    }
                  />
                </div>
                <div>
                  <label className="block text-slate-700 mb-1.5">Slug</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-mono focus:ring-2 focus:ring-brand-500 outline-none"
                    value={String(formInputs.slug || "")}
                    onChange={(e) => setFormInputs({ ...formInputs, slug: e.target.value })}
                  />
                </div>
                <div className="flex justify-end gap-3 pt-5 border-t border-slate-100 mt-2">
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold cursor-pointer transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold shadow-md shadow-brand-500/20 cursor-pointer transition"
                  >
                    Create Category
                  </button>
                </div>
              </form>
            )}

            {/* LOCATION MODAL */}
            {activeModal === "add-location" && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSaveResource("locations", "POST", formInputs);
                }}
                className="space-y-4 text-sm font-medium"
              >
                <div>
                  <label className="block text-slate-700 mb-1.5">City / Area Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Dubai Marina"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:ring-2 focus:ring-brand-500 outline-none"
                    value={String(formInputs.name || "")}
                    onChange={(e) =>
                      setFormInputs({
                        ...formInputs,
                        name: e.target.value,
                        slug: e.target.value.toLowerCase().replace(/[^a-z0-9]/g, "-"),
                      })
                    }
                  />
                </div>
                <div>
                  <label className="block text-slate-700 mb-1.5">Slug</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-mono focus:ring-2 focus:ring-brand-500 outline-none"
                    value={String(formInputs.slug || "")}
                    onChange={(e) => setFormInputs({ ...formInputs, slug: e.target.value })}
                  />
                </div>
                <div className="flex justify-end gap-3 pt-5 border-t border-slate-100 mt-2">
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold cursor-pointer transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold shadow-md shadow-brand-500/20 cursor-pointer transition"
                  >
                    Add Location
                  </button>
                </div>
              </form>
            )}

            {/* BLOG MODAL */}
            {activeModal === "add-blog" && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSaveResource("blog", "POST", formInputs);
                }}
                className="space-y-4 text-sm font-medium"
              >
                <div>
                  <label className="block text-slate-700 mb-1.5">Article Title</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:ring-2 focus:ring-brand-500 outline-none"
                    value={String(formInputs.title || "")}
                    onChange={(e) =>
                      setFormInputs({
                        ...formInputs,
                        title: e.target.value,
                        slug: e.target.value.toLowerCase().replace(/[^a-z0-9]/g, "-"),
                      })
                    }
                  />
                </div>
                <div>
                  <label className="block text-slate-700 mb-1.5">HTML Content</label>
                  <textarea
                    rows={5}
                    required
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-mono focus:ring-2 focus:ring-brand-500 outline-none"
                    value={String(formInputs.content || "")}
                    onChange={(e) => setFormInputs({ ...formInputs, content: e.target.value })}
                  />
                </div>
                <div className="flex justify-end gap-3 pt-5 border-t border-slate-100 mt-2">
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold cursor-pointer transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold shadow-md shadow-brand-500/20 cursor-pointer transition"
                  >
                    Publish Post
                  </button>
                </div>
              </form>
            )}

            {/* FAQ MODAL */}
            {activeModal === "add-faq" && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSaveResource("faqs", "POST", formInputs);
                }}
                className="space-y-4 text-sm font-medium"
              >
                <div>
                  <label className="block text-slate-700 mb-1.5">Question</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:ring-2 focus:ring-brand-500 outline-none"
                    value={String(formInputs.question || "")}
                    onChange={(e) => setFormInputs({ ...formInputs, question: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-slate-700 mb-1.5">Answer</label>
                  <textarea
                    rows={4}
                    required
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:ring-2 focus:ring-brand-500 outline-none"
                    value={String(formInputs.answer || "")}
                    onChange={(e) => setFormInputs({ ...formInputs, answer: e.target.value })}
                  />
                </div>
                <div className="flex justify-end gap-3 pt-5 border-t border-slate-100 mt-2">
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold cursor-pointer transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold shadow-md shadow-brand-500/20 cursor-pointer transition"
                  >
                    Save FAQ
                  </button>
                </div>
              </form>
            )}

            {/* TESTIMONIAL MODAL */}
            {activeModal === "add-testimonial" && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSaveResource("testimonials", "POST", formInputs);
                }}
                className="space-y-4 text-sm font-medium"
              >
                <div>
                  <label className="block text-slate-700 mb-1.5">Customer Name</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:ring-2 focus:ring-brand-500 outline-none"
                    value={String(formInputs.customerName || "")}
                    onChange={(e) => setFormInputs({ ...formInputs, customerName: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-slate-700 mb-1.5">Review Content</label>
                  <textarea
                    rows={4}
                    required
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:ring-2 focus:ring-brand-500 outline-none"
                    value={String(formInputs.content || "")}
                    onChange={(e) => setFormInputs({ ...formInputs, content: e.target.value })}
                  />
                </div>
                <div className="flex justify-end gap-3 pt-5 border-t border-slate-100 mt-2">
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold cursor-pointer transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold shadow-md shadow-brand-500/20 cursor-pointer transition"
                  >
                    Save Review
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
