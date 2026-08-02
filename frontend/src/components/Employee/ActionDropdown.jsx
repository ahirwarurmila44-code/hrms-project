import Swal from "sweetalert2";

import { FaEye, FaEdit, FaTrash } from "react-icons/fa";

export default function ActionDropdown({

    employee,

    onDelete

}) {

    const handleDelete = () => {

        Swal.fire({

            title: "Delete Employee?",

            text: "This action cannot be undone.",

            icon: "warning",

            showCancelButton: true,

            confirmButtonText: "Delete",

            confirmButtonColor: "#dc2626"

        }).then(result => {

            if (result.isConfirmed) {

                onDelete(employee.id);

            }

        });

    };

    return (

        <div className="flex gap-3">

            <button>

                <FaEye />

            </button>

            <button>

                <FaEdit />

            </button>

            <button

                onClick={handleDelete}

                className="text-red-600"

            >

                <FaTrash />

            </button>

        </div>

    );

}