export default function PageSizeSelector({
    params,
    onChange,
}) {

    return (

        <div className="flex items-center gap-2">

            <span className="text-sm text-gray-600">
                Show
            </span>

            <select
                value={params.per_page}
                onChange={(e) =>
                    onChange(
                        Number(e.target.value)
                    )
                }
                className="border rounded px-3 py-2 bg-white"
            >

                <option value={5}>
                    5
                </option>

                <option value={10}>
                    10
                </option>

                <option value={25}>
                    25
                </option>

                <option value={50}>
                    50
                </option>

                <option value={100}>
                    100
                </option>

            </select>

            <span className="text-sm text-gray-600">
                entries
            </span>

        </div>

    );

}