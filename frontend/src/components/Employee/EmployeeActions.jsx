import { FaEye, FaEdit, FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function EmployeeActions({ employee, onDelete }) {

    const navigate = useNavigate();

    return (

        <div className="flex gap-2">

            <button
                onClick={() => navigate(`/employees/${employee.id}`)}
                className="text-blue-600"
            >
                <FaEye />
            </button>

            <button
                onClick={() => navigate(`/employees/edit/${employee.id}`)}
                className="text-green-600"
            >
                <FaEdit />
            </button>

            <button
                onClick={() => onDelete(employee)}
                className="text-red-600"
            >
                <FaTrash />
            </button>

        </div>

    );
}

// import Swal from "sweetalert2";

// import { FaEye, FaEdit, FaTrash } from "react-icons/fa";

// export default function ActionDropdown({

//     employee,

//     onDelete

// }) {

//     const handleDelete = () => {

//         Swal.fire({

//             title: "Delete Employee?",

//             text: "This action cannot be undone.",

//             icon: "warning",

//             showCancelButton: true,

//             confirmButtonText: "Delete",

//             confirmButtonColor: "#dc2626"

//         }).then(result => {

//             if (result.isConfirmed) {

//                 onDelete(employee.id);

//             }

//         });

//     };

//     return (

//         <div className="flex gap-3">

//             <button>

//                 <FaEye />

//             </button>

//             <button>

//                 <FaEdit />

//             </button>

//             <button

//                 onClick={handleDelete}

//                 className="text-red-600"

//             >

//                 <FaTrash />

//             </button>

//         </div>

//     );

// }