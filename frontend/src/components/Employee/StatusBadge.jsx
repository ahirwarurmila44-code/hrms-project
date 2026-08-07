export default function StatusBadge({ status }) {

    return (
        <span
            className={`px-3 py-1 rounded-full text-xs font-semibold
                ${
                    status === "active"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                }`}
        >
            {status}
        </span>
    );
}
// import clsx from "clsx";

// export default function StatusBadge({ status }) {

//     const classes = clsx(

//         "px-3 py-1 rounded-full text-xs font-semibold",

//         {
//             "bg-green-100 text-green-700": status === true,

//             "bg-red-100 text-red-700": status === false,
//         }

//     );

//     return (

//         <span className={classes}>

//             {status ? "Active" : "Inactive"}

//         </span>

//     );

// }