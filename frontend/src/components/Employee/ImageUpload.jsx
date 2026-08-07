import { useEffect, useState } from "react";

export default function ImageUpload({
    setValue,
    image = null,
}) {

    const [preview, setPreview] = useState(image);

    useEffect(() => {
        setPreview(image);
    }, [image]);

    const handleImage = (e) => {

        const file = e.target.files[0];

        if (!file) return;

        setValue("photo", file, {
            shouldValidate: true,
        });

        setPreview(URL.createObjectURL(file));
    };

    return (
        <div>

            <label className="block mb-2 font-medium">
                Employee Photo
            </label>

            <input
                type="file"
                accept=".jpg,.jpeg,.png"
                onChange={handleImage}
                className="w-full border rounded-lg p-2"
            />

            {preview && (
                <img
                    src={preview}
                    alt="Preview"
                    className="w-24 h-24 rounded-full mt-4 object-cover border"
                />
            )}

        </div>
    );
}