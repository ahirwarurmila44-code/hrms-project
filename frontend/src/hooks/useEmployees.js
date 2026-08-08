import { useCallback, useEffect, useState,} from "react";

import employeeService from "../services/employeeService";

export default function useEmployees(params) {

    const [employees, setEmployees] = useState([]);

    const [pagination, setPagination] = useState({
        current_page: 1,
        last_page: 1,
        per_page: 10,
        total: 0,
        from: 0,
        to: 0,
    });

    const [loading, setLoading] = useState(false);


    const fetchEmployees = useCallback(
        async () => {

            try {

                setLoading(true);


                // console.log(
                //     "EMPLOYEE PARAMS:",
                //     params
                // );


                const response =
                    await employeeService.getEmployees(
                        params
                    );


                console.log(
                    "EMPLOYEE RESPONSE:",
                    response.data
                );


                setEmployees(
                    response.data?.data || []
                );


                setPagination(
                    response.data?.meta || {}
                );


            } catch (error) {

                // console.error(
                //     "FETCH EMPLOYEES ERROR:",
                //     error
                // );

                setEmployees([]);

            } finally {

                setLoading(false);

            }

        },
        [params]
    );


    useEffect(() => {

        fetchEmployees();

    }, [fetchEmployees]);


    return {

        employees,

        pagination,

        loading,

        fetchEmployees,

    };

}