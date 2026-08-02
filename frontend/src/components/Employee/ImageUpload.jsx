import { useState } from "react";

export default function ImageUpload({

    register,

    setValue

}) {

    const [preview, setPreview] = useState(null);

    const handleImage = (e) => {

        const file = e.target.files[0];

        if (!file) return;

        setValue("photo", file);

        setPreview(URL.createObjectURL(file));

    };

    return (

        <div>

            <label className="block mb-2 font-medium">

                Employee Photo

            </label>

            <input

                type="file"

                accept="image/*"

                {...register("photo")}

                onChange={handleImage}

            />

            {

                preview && (

                    <img

                        src={preview}

                        alt="preview"

                        className="w-24 h-24 rounded-full mt-4 object-cover"

                    />

                )

            }

        </div>

    );

}