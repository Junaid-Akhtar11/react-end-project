import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../context/AuthContext";

const LISTINGS_STORAGE_KEY = "residue_listings";
const CLAIMS_STORAGE_KEY = "residue_claims";

const seedListings = [
  {
    id: "seed-1",
    vendorId: "demo-vendor",
    vendorName: "Green Spoon Cafe",
    title: "Bakery Rescue Box",
    quantity: 6,
    expiryTime: "20:00",
    notes: "Assorted croissants and muffins",
    createdAt: Date.now(),
  },
];

function readStorage(key, fallback) {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

export default function Dashboard() {
  const { user } = useAuth();
  const [listings, setListings] = useState(() => readStorage(LISTINGS_STORAGE_KEY, seedListings));
  const [claims, setClaims] = useState(() => readStorage(CLAIMS_STORAGE_KEY, []));
  const [title, setTitle] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [expiryTime, setExpiryTime] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    localStorage.setItem(LISTINGS_STORAGE_KEY, JSON.stringify(listings));
  }, [listings]);

  useEffect(() => {
    localStorage.setItem(CLAIMS_STORAGE_KEY, JSON.stringify(claims));
  }, [claims]);

  const isVendor = user?.role === "vendor";

  const vendorListings = useMemo(
    () => listings.filter((listing) => listing.vendorId === user?.id),
    [listings, user?.id]
  );
  const availableListings = useMemo(() => listings.filter((listing) => listing.quantity > 0), [listings]);
  const customerClaims = useMemo(
    () => claims.filter((claim) => claim.customerId === user?.id),
    [claims, user?.id]
  );

  const handleCreateListing = (e) => {
    e.preventDefault();

    const parsedQty = Number.parseInt(quantity, 10);
    if (!title.trim() || !expiryTime || Number.isNaN(parsedQty) || parsedQty < 1) {
      setError("Enter a title, a valid quantity, and an expiry time.");
      return;
    }

    setError("");
    setListings((current) => [
      ...current,
      {
        id: `${Date.now()}`,
        vendorId: user.id,
        vendorName: user.displayName || user.email,
        title: title.trim(),
        quantity: parsedQty,
        expiryTime,
        notes: notes.trim(),
        createdAt: Date.now(),
      },
    ]);
    setTitle("");
    setQuantity("1");
    setExpiryTime("");
    setNotes("");
  };

  const handleDeleteListing = (listingId) => {
    setListings((current) =>
      current.filter((listing) => !(listing.id === listingId && listing.vendorId === user.id))
    );
    setClaims((current) => current.filter((claim) => claim.listingId !== listingId));
  };

  const handleClaimListing = (listingId) => {
    const target = listings.find((listing) => listing.id === listingId);
    if (!target || target.quantity < 1) return;

    setListings((current) =>
      current.map((listing) =>
        listing.id === listingId ? { ...listing, quantity: listing.quantity - 1 } : listing
      )
    );
    setClaims((current) => [
      ...current,
      {
        id: `${Date.now()}`,
        listingId,
        customerId: user.id,
        customerEmail: user.email,
        vendorId: target.vendorId,
        status: "reserved",
        claimedAt: new Date().toISOString(),
      },
    ]);
  };

  return (
    <section className="dashboard">
      <header className="section-header">
        <h2>{isVendor ? "Vendor Dashboard" : "Customer Dashboard"}</h2>
        <p>
          Signed in as <strong>{user?.email}</strong> ({user?.role})
        </p>
      </header>

      {isVendor ? (
        <>
          <form className="card form-grid" onSubmit={handleCreateListing}>
            <h3>Create a listing</h3>
            <input
              className="input"
              placeholder="Listing title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <div className="two-col">
              <input
                className="input"
                type="number"
                min="1"
                placeholder="Quantity"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
              />
              <input
                className="input"
                type="time"
                value={expiryTime}
                onChange={(e) => setExpiryTime(e.target.value)}
              />
            </div>
            <textarea
              className="input"
              placeholder="Optional notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
            {error ? <p className="form-error">{error}</p> : null}
            <button className="btn btn-primary" type="submit">
              Add listing
            </button>
          </form>

          <div className="card">
            <h3>Your listings</h3>
            <div className="list-grid">
              {vendorListings.length === 0 ? (
                <p className="empty-state">You have no listings yet.</p>
              ) : (
                vendorListings.map((listing) => (
                  <article className="list-card" key={listing.id}>
                    <div>
                      <h4>{listing.title}</h4>
                      <p>Qty: {listing.quantity}</p>
                      <p>Expires: {listing.expiryTime}</p>
                      {listing.notes ? <p>{listing.notes}</p> : null}
                    </div>
                    <button
                      className="btn btn-danger"
                      type="button"
                      onClick={() => handleDeleteListing(listing.id)}
                    >
                      Delete
                    </button>
                  </article>
                ))
              )}
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="card">
            <h3>Available listings</h3>
            <div className="list-grid">
              {availableListings.length === 0 ? (
                <p className="empty-state">No listings are currently available.</p>
              ) : (
                availableListings.map((listing) => (
                  <article className="list-card" key={listing.id}>
                    <div>
                      <h4>{listing.title}</h4>
                      <p>Vendor: {listing.vendorName}</p>
                      <p>Qty left: {listing.quantity}</p>
                      <p>Expires: {listing.expiryTime}</p>
                    </div>
                    <button
                      className="btn btn-primary"
                      type="button"
                      disabled={listing.quantity < 1}
                      onClick={() => handleClaimListing(listing.id)}
                    >
                      Claim
                    </button>
                  </article>
                ))
              )}
            </div>
          </div>

          <div className="card">
            <h3>Your claims</h3>
            <div className="list-grid">
              {customerClaims.length === 0 ? (
                <p className="empty-state">You have not claimed any listing yet.</p>
              ) : (
                customerClaims.map((claim) => (
                  <article className="list-card" key={claim.id}>
                    <div>
                      <h4>Claim {claim.id}</h4>
                      <p>Status: {claim.status}</p>
                      <p>Claimed at: {new Date(claim.claimedAt).toLocaleString()}</p>
                    </div>
                  </article>
                ))
              )}
            </div>
          </div>
        </>
      )}
    </section>
  );
}