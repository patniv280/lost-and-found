import { useState, useEffect, useRef } from "react";

const APPWRITE_ENDPOINT = "https://nyc.cloud.appwrite.io/v1";
const PROJECT_ID = "69e8b2e700330d888acd";
const DATABASE_ID = "69e8b31d001547be1dcd";
const COLLECTION_ID = "items";
const BUCKET_ID = "69e8b506003579a8fe3b";

const headers = () => ({
  "Content-Type": "application/json",
  "X-Appwrite-Project": PROJECT_ID,
});

const api = {
  async listDocs() {
    const res = await fetch(
      `${APPWRITE_ENDPOINT}/databases/${DATABASE_ID}/collections/${COLLECTION_ID}/documents`,
      { headers: headers() }
    );
    const data = await res.json();
    console.log("Fetched:", data);
    return data;
  },
  async createDoc(data) {
    const res = await fetch(
      `${APPWRITE_ENDPOINT}/databases/${DATABASE_ID}/collections/${COLLECTION_ID}/documents`,
      {
        method: "POST",
        headers: headers(),
        body: JSON.stringify({ documentId: "unique()", data }),
      }
    );
    return res.json();
  },
  async updateDoc(docId, data) {
    const res = await fetch(
      `${APPWRITE_ENDPOINT}/databases/${DATABASE_ID}/collections/${COLLECTION_ID}/documents/${docId}`,
      {
        method: "PATCH",
        headers: headers(),
        body: JSON.stringify({ data }),
      }
    );
    return res.json();
  },
  async uploadFile(file) {
    const form = new FormData();
    form.append("fileId", "unique()");
    form.append("file", file);
    const res = await fetch(
      `${APPWRITE_ENDPOINT}/storage/buckets/${BUCKET_ID}/files`,
      {
        method: "POST",
        headers: { "X-Appwrite-Project": PROJECT_ID },
        body: form,
      }
    );
    return res.json();
  },
  filePreview(fileId) {
    return `${APPWRITE_ENDPOINT}/storage/buckets/${BUCKET_ID}/files/${fileId}/preview?project=${PROJECT_ID}&width=400`;
  },
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Mono:wght@400;500&family=DM+Sans:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --cream: #FAF7F2;
    --ink: #1A1612;
    --rust: #C4522A;
    --rust-light: #E8866A;
    --sage: #7A8C6E;
    --warm-gray: #8C8278;
    --card-bg: #FFFFFF;
    --border: rgba(26,22,18,0.12);
    --shadow-hover: 0 8px 32px rgba(26,22,18,0.14);
  }

  body { font-family: 'DM Sans', sans-serif; background: var(--cream); color: var(--ink); min-height: 100vh; }
  .app { max-width: 1200px; margin: 0 auto; padding: 0 24px 80px; }

  .header {
    padding: 48px 0 32px;
    border-bottom: 1.5px solid var(--border);
    margin-bottom: 40px;
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 24px;
    flex-wrap: wrap;
  }
  .header-left h1 {
    font-family: 'Instrument Serif', serif;
    font-size: clamp(2.2rem, 5vw, 3.6rem);
    font-weight: 400;
    line-height: 1;
    letter-spacing: -0.02em;
  }
  .header-left h1 em { font-style: italic; color: var(--rust); }
  .header-left p { margin-top: 8px; font-size: 0.95rem; color: var(--warm-gray); font-weight: 300; }

  .btn-post {
    font-family: 'DM Mono', monospace;
    font-size: 0.78rem;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    background: var(--ink);
    color: var(--cream);
    border: none;
    padding: 14px 28px;
    cursor: pointer;
    transition: background 0.2s;
  }
  .btn-post:hover { background: var(--rust); }

  .search-bar {
    display: flex;
    margin-bottom: 36px;
    border: 1.5px solid var(--border);
    background: white;
    overflow: hidden;
  }
  .search-bar input {
    flex: 1;
    border: none;
    outline: none;
    padding: 14px 20px;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.95rem;
    background: transparent;
    color: var(--ink);
  }
  .search-bar input::placeholder { color: var(--warm-gray); }
  .search-label {
    font-family: 'DM Mono', monospace;
    font-size: 0.72rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--warm-gray);
    padding: 14px 20px;
    border-left: 1.5px solid var(--border);
    display: flex;
    align-items: center;
    background: var(--cream);
  }

  .stats-row {
    font-family: 'DM Mono', monospace;
    font-size: 0.75rem;
    color: var(--warm-gray);
    letter-spacing: 0.06em;
    text-transform: uppercase;
    margin-bottom: 20px;
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 24px;
  }

  .card {
    background: var(--card-bg);
    border: 1.5px solid var(--border);
    overflow: hidden;
    transition: box-shadow 0.25s, transform 0.2s;
    animation: cardIn 0.4s ease both;
  }
  .card:hover { box-shadow: var(--shadow-hover); transform: translateY(-3px); }
  @keyframes cardIn {
    from { opacity: 0; transform: translateY(12px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .card-image { width: 100%; height: 180px; object-fit: cover; display: block; border-bottom: 1.5px solid var(--border); }
  .card-no-image {
    width: 100%; height: 120px;
    background: linear-gradient(135deg, #F0EBE3 0%, #E6DDD2 100%);
    display: flex; align-items: center; justify-content: center;
    border-bottom: 1.5px solid var(--border);
    font-size: 2.5rem; color: var(--warm-gray);
  }
  .card-body { padding: 20px; }
  .card-tag {
    display: inline-block;
    font-family: 'DM Mono', monospace;
    font-size: 0.65rem; letter-spacing: 0.12em; text-transform: uppercase;
    color: var(--rust); background: rgba(196,82,42,0.09);
    padding: 4px 10px; margin-bottom: 12px;
  }
  .card-name {
    font-family: 'Instrument Serif', serif;
    font-size: 1.35rem; font-weight: 400;
    color: var(--ink); margin-bottom: 8px; line-height: 1.2;
  }
  .card-location { font-size: 0.85rem; color: var(--warm-gray); margin-bottom: 6px; }
  .card-email { font-size: 0.82rem; color: var(--sage); margin-bottom: 20px; font-family: 'DM Mono', monospace; word-break: break-all; }
  .btn-claim {
    width: 100%;
    font-family: 'DM Mono', monospace;
    font-size: 0.72rem; font-weight: 500; letter-spacing: 0.1em; text-transform: uppercase;
    border: 1.5px solid var(--ink); background: transparent; color: var(--ink);
    padding: 12px; cursor: pointer;
    transition: background 0.2s, color 0.2s;
  }
  .btn-claim:hover:not(:disabled) { background: var(--ink); color: var(--cream); }
  .btn-claim:disabled { opacity: 0.4; cursor: not-allowed; }

  .empty { grid-column: 1/-1; text-align: center; padding: 80px 20px; color: var(--warm-gray); }
  .empty .empty-icon { font-size: 3rem; margin-bottom: 16px; }
  .empty p { font-family: 'Instrument Serif', serif; font-size: 1.3rem; font-style: italic; }

  .overlay {
    position: fixed; inset: 0;
    background: rgba(26,22,18,0.55); backdrop-filter: blur(4px);
    z-index: 100; display: flex; align-items: center; justify-content: center;
    padding: 24px; animation: fadeIn 0.2s ease;
  }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

  .modal {
    background: var(--cream); width: 100%; max-width: 520px;
    border: 1.5px solid var(--border);
    animation: slideUp 0.25s ease; max-height: 90vh; overflow-y: auto;
  }
  @keyframes slideUp {
    from { opacity: 0; transform: translateY(24px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .modal-header {
    padding: 28px 32px 20px; border-bottom: 1.5px solid var(--border);
    display: flex; align-items: flex-start; justify-content: space-between;
  }
  .modal-header h2 { font-family: 'Instrument Serif', serif; font-size: 1.8rem; font-weight: 400; }
  .modal-header h2 em { font-style: italic; color: var(--rust); }
  .btn-close {
    background: none; border: none; font-size: 1.4rem;
    cursor: pointer; color: var(--warm-gray); line-height: 1; margin-top: 4px;
  }
  .modal-body { padding: 28px 32px 32px; }

  .field { margin-bottom: 22px; }
  .field label {
    display: block; font-family: 'DM Mono', monospace;
    font-size: 0.72rem; letter-spacing: 0.1em; text-transform: uppercase;
    color: var(--warm-gray); margin-bottom: 8px;
  }
  .field input {
    width: 100%; border: 1.5px solid var(--border); background: white;
    padding: 12px 16px; font-family: 'DM Sans', sans-serif;
    font-size: 0.95rem; color: var(--ink); outline: none;
    transition: border-color 0.2s;
  }
  .field input:focus { border-color: var(--rust); }

  .file-upload-label {
    display: flex; flex-direction: column; align-items: center; gap: 8px;
    border: 1.5px dashed var(--border); padding: 24px; cursor: pointer;
    font-size: 0.85rem; color: var(--warm-gray); text-align: center;
  }
  .file-upload-label .icon { font-size: 1.8rem; }
  .file-upload-label input { display: none; }
  .file-preview { width: 100%; height: 140px; object-fit: cover; border: 1.5px solid var(--border); margin-top: 10px; }

  .btn-submit {
    width: 100%; font-family: 'DM Mono', monospace;
    font-size: 0.8rem; letter-spacing: 0.1em; text-transform: uppercase;
    background: var(--rust); color: white; border: none;
    padding: 16px; cursor: pointer; margin-top: 8px;
    transition: background 0.2s; font-weight: 500;
  }
  .btn-submit:hover:not(:disabled) { background: #A8421E; }
  .btn-submit:disabled { opacity: 0.5; cursor: not-allowed; }

  .error-msg {
    background: rgba(196,82,42,0.1); border: 1.5px solid var(--rust-light);
    color: var(--rust); padding: 12px 16px; font-size: 0.85rem; margin-bottom: 16px;
  }

  .skeleton-card { background: white; border: 1.5px solid var(--border); overflow: hidden; }
  .skeleton-img { width: 100%; height: 120px; background: linear-gradient(90deg, #F0EBE3 25%, #E6DDD2 50%, #F0EBE3 75%); background-size: 200%; animation: shimmer 1.4s infinite; }
  .skeleton-body { padding: 20px; }
  .skeleton-line { height: 12px; background: linear-gradient(90deg, #F0EBE3 25%, #E6DDD2 50%, #F0EBE3 75%); background-size: 200%; animation: shimmer 1.4s infinite; margin-bottom: 10px; border-radius: 2px; }
  .skeleton-line.short { width: 60%; }
  .skeleton-line.med { width: 80%; }
  @keyframes shimmer { from { background-position: 200% 0; } to { background-position: -200% 0; } }

  .toast {
    position: fixed; bottom: 32px; right: 32px;
    background: var(--ink); color: var(--cream);
    padding: 14px 24px; font-family: 'DM Mono', monospace;
    font-size: 0.78rem; letter-spacing: 0.06em;
    z-index: 200; animation: toastIn 0.3s ease; max-width: 320px;
  }
  @keyframes toastIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }

  @media (max-width: 600px) {
    .modal-header, .modal-body { padding-left: 20px; padding-right: 20px; }
    .header { flex-direction: column; align-items: flex-start; }
  }
`;

export default function LostAndFound() {
  const [items, setItems] = useState([]);
  const [allItems, setAllItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState(null);
  const [claimingId, setClaimingId] = useState(null);
  const searchTimer = useRef(null);

  const [form, setForm] = useState({ name: "", location: "", email: "" });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const fetchItems = async () => {
    setLoading(true);
    try {
      const data = await api.listDocs();
      const lostItems = (data.documents || []).filter(i => i.status === "Lost");
      setAllItems(lostItems);
      setItems(lostItems);
    } catch (err) {
      console.error(err);
      showToast("⚠ Could not load items. Check your Appwrite config.");
      setItems([]);
    }
    setLoading(false);
  };

  useEffect(() => { fetchItems(); }, []);

  const handleSearch = (val) => {
    setSearch(val);
    clearTimeout(searchTimer.current);
    searchTimer.current = setTimeout(() => {
      if (!val.trim()) {
        setItems(allItems);
      } else {
        const filtered = allItems.filter(i =>
          i.name.toLowerCase().includes(val.toLowerCase())
        );
        setItems(filtered);
      }
    }, 300);
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleSubmit = async () => {
    setFormError("");
    if (!form.name || !form.location || !form.email) {
      setFormError("Please fill in all required fields.");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(form.email)) {
      setFormError("Please enter a valid email address.");
      return;
    }
    setSubmitting(true);
    try {
      let imageId = "";
      if (imageFile) {
        const uploaded = await api.uploadFile(imageFile);
        imageId = uploaded.$id || "";
      }
      await api.createDoc({ ...form, status: "Lost", imageId });
      setShowModal(false);
      setForm({ name: "", location: "", email: "" });
      setImageFile(null);
      setImagePreview(null);
      showToast("✓ Item posted to the board!");
      fetchItems();
    } catch (err) {
      console.error(err);
      setFormError("Something went wrong. Check your Appwrite config.");
    }
    setSubmitting(false);
  };

  const handleClaim = async (docId) => {
    setClaimingId(docId);
    try {
      await api.updateDoc(docId, { status: "Claimed" });
      setItems(prev => prev.filter(i => i.$id !== docId));
      setAllItems(prev => prev.filter(i => i.$id !== docId));
      showToast("✓ Item marked as Claimed!");
    } catch {
      showToast("⚠ Could not update item.");
    }
    setClaimingId(null);
  };

  return (
    <>
      <style>{css}</style>
      <div className="app">
        <header className="header">
          <div className="header-left">
            <h1>Lost <em>&</em> Found</h1>
            <p>Community notice board — post items, help neighbours.</p>
          </div>
          <button className="btn-post" onClick={() => { setShowModal(true); setFormError(""); }}>
            + Post Lost Item
          </button>
        </header>

        <div className="search-bar">
          <input
            type="text"
            placeholder='Search items — try "Keys", "Wallet", "Phone"…'
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
          />
          <span className="search-label">🔍 Search</span>
        </div>

        {!loading && (
          <p className="stats-row">
            {items.length === 0 ? "No items found" : `${items.length} item${items.length !== 1 ? "s" : ""} on the board`}
            {search && ` · filtered by "${search}"`}
          </p>
        )}

        <div className="grid">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="skeleton-card">
                  <div className="skeleton-img" />
                  <div className="skeleton-body">
                    <div className="skeleton-line short" />
                    <div className="skeleton-line med" />
                    <div className="skeleton-line" />
                  </div>
                </div>
              ))
            : items.length === 0
            ? (
                <div className="empty">
                  <div className="empty-icon">🔍</div>
                  <p>{search ? `Nothing found for "${search}"` : "The board is empty — be the first to post!"}</p>
                </div>
              )
            : items.map((item) => (
                <div key={item.$id} className="card">
                  {item.imageId ? (
                    <img className="card-image" src={api.filePreview(item.imageId)} alt={item.name} />
                  ) : (
                    <div className="card-no-image">📦</div>
                  )}
                  <div className="card-body">
                    <span className="card-tag">Lost</span>
                    <h3 className="card-name">{item.name}</h3>
                    <p className="card-location">📍 {item.location}</p>
                    <p className="card-email">✉ {item.email}</p>
                    <button
                      className="btn-claim"
                      onClick={() => handleClaim(item.$id)}
                      disabled={claimingId === item.$id}
                    >
                      {claimingId === item.$id ? "Updating…" : "✓ I Found This — Claim"}
                    </button>
                  </div>
                </div>
              ))}
        </div>
      </div>

      {showModal && (
        <div className="overlay" onClick={(e) => e.target === e.currentTarget && setShowModal(false)}>
          <div className="modal">
            <div className="modal-header">
              <h2>Post a <em>Lost</em> Item</h2>
              <button className="btn-close" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <div className="modal-body">
              {formError && <div className="error-msg">{formError}</div>}
              <div className="field">
                <label>Item Name *</label>
                <input type="text" placeholder="e.g. Blue Water Bottle" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div className="field">
                <label>Location Found *</label>
                <input type="text" placeholder="e.g. Near Library Gate 2" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
              </div>
              <div className="field">
                <label>Contact Email *</label>
                <input type="email" placeholder="your@email.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
              <div className="field">
                <label>Photo (optional)</label>
                <label className="file-upload-label">
                  <span className="icon">📷</span>
                  <span>{imageFile ? imageFile.name : "Click to upload a photo"}</span>
                  <input type="file" accept="image/*" onChange={handleImage} />
                </label>
                {imagePreview && <img className="file-preview" src={imagePreview} alt="Preview" />}
              </div>
              <button className="btn-submit" onClick={handleSubmit} disabled={submitting}>
                {submitting ? "Posting…" : "Post to Board"}
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </>
  );
}
