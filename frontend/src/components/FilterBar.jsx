export default function FilterBar({
  type,
  setType,
  status,
  setStatus,
  search,
  setSearch,
}) {
  return (
    <div className="filter-bar">
      <input
        type="text"
        placeholder="Search by item, location, or category..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="All">All Types</option>
        <option value="Lost">Lost</option>
        <option value="Found">Found</option>
      </select>

      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="All">All Statuses</option>
        <option value="Open">Open</option>
        <option value="Claimed">Claimed</option>
      </select>
    </div>
  );
}
