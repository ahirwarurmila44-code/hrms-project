export default function SelectField({
    label,
    name,
    register,
    options = [],
    error,
}) {

    return (
        <div>

            <label className="block mb-1 font-small">
                {label}
            </label>

            <select
                {...register(name)}
                className="w-full border rounded-lg p-2"
            >

                <option value="">
                    Select {label}
                </option>

                {options.map((option) => (
                    <option
                        key={option.id}
                        value={String(option.id)}
                    >
                        {option.name}
                    </option>
                ))}

            </select>

            {error && (
                <p className="text-red-500 text-sm mt-1">
                    {error.message}
                </p>
            )}

        </div>
    );
}