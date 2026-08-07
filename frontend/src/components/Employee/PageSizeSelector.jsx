export default function PageSizeSelector({ params, setParams }) {
    return (
        <div className="flex items-center gap-2">
            <label className="text-sm font-medium">
                Show
            </label>

            <select
                value={params.per_page}
                onChange={(e) =>
                    setParams((prev) => ({
                        ...prev,
                        page: 1,
                        per_page: Number(e.target.value),
                    }))
                }
                className="border rounded px-3 py-2"
            >
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
                <option value={100}>100</option>
            </select>

            <span className="text-sm">entries</span>
        </div>
    );
}