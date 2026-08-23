export default function StatusToggle({
    status,
    onChange,
}) {

    const isActive = status === "active";

    return (
        <button
            type="button"
            onClick={() => {
                console.log(
                    "STATUS BUTTON CLICKED:",
                    status
                );

                onChange?.();
            }}
            aria-label={
                isActive
                    ? "Deactivate employee"
                    : "Activate employee"
            }
            className={`
                relative
                inline-flex
                h-6
                w-11
                items-center
                rounded-full
                transition-colors
                duration-200
                cursor-pointer
                focus:outline-none
                focus:ring-2
                focus:ring-green-400
                focus:ring-offset-2
                ${
                    isActive
                        ? "bg-green-500"
                        : "bg-gray-300"
                }
            `}
        >

            <span
                className={`
                    inline-block
                    h-5
                    w-5
                    rounded-full
                    bg-white
                    shadow
                    transform
                    transition-transform
                    duration-200
                    ${
                        isActive
                            ? "translate-x-5"
                            : "translate-x-1"
                    }
                `}
            />

        </button>
    );
}