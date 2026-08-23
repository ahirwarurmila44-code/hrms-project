import useDepartments from "../../hooks/useDepartments";

export default function EmployeeFilters({

    params,

    setParams

}) {

    const departments = useDepartments();

    return (

        <div className="grid grid-cols-3 gap-4">

            <select

                value={params.department}

                onChange={(e)=>

                    setParams({

                        ...params,

                        department:e.target.value,

                        page:1

                    })

                }

                className="border rounded-lg p-2"

            >

                <option value="">

                    All Departments

                </option>

                {

                    departments.map(department=>(

                        <option

                            key={department.id}

                            value={department.id}

                        >

                            {department.name}

                        </option>

                    ))

                }

            </select>

        </div>

    );

}