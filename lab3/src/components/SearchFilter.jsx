export default function SearchFilter({
  majors,
  searchKeyword,
  setSearchKeyword,
  selectedMajor,
  setSelectedMajor,
}) {
  return (
    <div className="toolbar">
      <input
        type="text"
        placeholder="Search students by name..."
        value={searchKeyword}
        onChange={(event) => setSearchKeyword(event.target.value)}
      />

      <select
        value={selectedMajor}
        onChange={(event) => setSelectedMajor(event.target.value)}
      >
        <option value="All Majors">All Majors</option>
        {majors.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </div>
  );
}
