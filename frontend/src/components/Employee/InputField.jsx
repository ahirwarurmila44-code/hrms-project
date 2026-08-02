export default function InputField({

    label,

    name,

    type = "text",

    register,

    error

}) {

    return (

        <div>

            <label className="block mb-1 font-medium">

                {label}

            </label>

            <input

                type={type}

                {...register(name)}

                className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"

            />

            {

                error && (

                    <p className="text-red-500 text-sm mt-1">

                        {error.message}

                    </p>

                )

            }

        </div>

    );

}